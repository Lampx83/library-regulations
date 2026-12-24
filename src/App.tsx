import { useState, useMemo, useEffect, useRef } from "react"
import { BookOpen, Building2, FileCheck2, Search, FileText, ListChecks, MessageCircleQuestion, X, Printer } from "lucide-react"
import { DOCS, type RegDoc } from "./content"

const ICONS: Record<string, typeof FileText> = { BookOpen, Building2, FileCheck2, Search, FileText, ListChecks }

// Đường tới trợ lý hỏi–đáp "Quy định hướng dẫn" (cùng instance Library). Mở ở tab Portal (thoát iframe).
const ASSISTANT_URL = "/library/assistants/library_regulation"

function applyThemeFromParam() {
  try {
    const t = new URLSearchParams(window.location.search).get("theme")
    if (t === "dark") document.documentElement.classList.add("dark")
    else if (t === "light") document.documentElement.classList.remove("dark")
  } catch {
    // ignore
  }
}

function normalize(s: string): string {
  return s.normalize("NFC").toLowerCase()
}

function isAllCaps(s: string): boolean {
  const letters = s.replace(/[^A-Za-zÀ-ỹĐđ]/g, "")
  return letters.length >= 6 && letters === letters.toUpperCase()
}

// Nhãn thường gặp (để tách dòng khi dính liền). KHÔNG để nhãn là con của nhãn khác
// (vd bỏ "Điện thoại" vì là con của "Số điện thoại") để tránh tách sai.
const LABELS = "Địa chỉ|Số điện thoại|Email|E-mail|Website|Fax|Hotline|Giờ mở cửa|Thời gian|Ghi chú|Lưu ý"
const TOKEN_RE = /^(https?:\/\/\S+|www\.\S+|[\w.+-]+@[\w-]+\.[\w.-]+)(\s+)(.+)$/s // token(URL/email) + phần còn lại

type Block =
  | { kind: "heading"; text: string }
  | { kind: "step"; num: string; text: string }
  | { kind: "label"; label: string; value: string }
  | { kind: "para"; text: string }

// Giữ xuống dòng gốc; tách thêm trước mục đánh số & nhãn khi văn bản bị dính liền.
function parseDoc(body: string): Block[] {
  let t = body.replace(/\r/g, "")
  t = t.replace(new RegExp(`([^\\n])\\s+(?=\\d{1,2}\\.\\s+[A-ZÀ-Ỹ"“])`, "g"), "$1\n") // trước "N. Chữ hoa"
  t = t.replace(new RegExp(`([^\\n])\\s+(?=(?:${LABELS})\\s*:)`, "gi"), "$1\n") // trước "Nhãn:"
  const lines = t.split("\n").map((l) => l.replace(/\s{2,}/g, " ").trim()).filter(Boolean)
  const blocks: Block[] = []
  for (const line of lines) {
    let m: RegExpMatchArray | null
    if ((m = line.match(/^(\d{1,2}(?:\.\d+)*)\.\s+(.*)$/))) {
      const rest = m[2].trim()
      // Mục ngắn, không kết bằng dấu câu → coi như tiêu đề mục; còn lại là bước.
      if (rest.length <= 60 && !/[.:;]$/.test(rest)) blocks.push({ kind: "heading", text: `${m[1]}. ${rest}` })
      else blocks.push({ kind: "step", num: `${m[1]}.`, text: rest })
      continue
    }
    if (/^[IVXLC]+\.\s+/.test(line) || (isAllCaps(line) && line.length < 80 && !line.includes(":"))) {
      blocks.push({ kind: "heading", text: line })
      continue
    }
    // "Đăng nhập https://…" không phải nhãn: dấu hai chấm thuộc về đường dẫn
    if ((m = line.match(/^([^:]{2,28}):(?!\/\/)\s*(\S.*)$/)) && m[1].trim().split(/\s+/).length <= 5) {
      const label = m[1].trim()
      let value = m[2].trim()
      // Nếu value = URL/email rồi dính cả đoạn văn phía sau → chỉ giữ token, phần văn tách thành đoạn riêng.
      const tok = value.match(TOKEN_RE)
      if (tok) {
        value = tok[1]
        blocks.push({ kind: "label", label, value })
        for (const seg of splitLongPara(tok[3].trim())) blocks.push({ kind: "para", text: seg })
      } else {
        blocks.push({ kind: "label", label, value })
      }
      continue
    }
    for (const seg of splitLongPara(line)) blocks.push({ kind: "para", text: seg })
  }
  return blocks
}

// Đoạn văn dài liền mạch (mất ngắt đoạn khi trích Word) → tách theo câu thành các đoạn ~2-3 câu.
function splitLongPara(text: string): string[] {
  if (text.length <= 320) return [text]
  const sentences = text.match(/[^.!?…]+[.!?…]+["”)\]]?(?:\s+|$)/g)
  if (!sentences || sentences.length < 2) return [text]
  const out: string[] = []
  let buf = ""
  for (const s of sentences) {
    buf += s
    if (buf.length >= 260) {
      out.push(buf.trim())
      buf = ""
    }
  }
  if (buf.trim()) out.push(buf.trim())
  return out
}

// Không lấy dấu câu đứng cuối vào đường dẫn: "(https://…),"
const URL_RE = /(https?:\/\/[^\s]*[^\s.,;:!?)»”]|www\.[^\s]*[^\s.,;:!?)»”]|(?<![\p{L}\p{N}])[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/gu

// Linkify URL/email + highlight từ khóa tìm kiếm.
function renderInline(text: string, q: string): React.ReactNode {
  const segs = text.split(URL_RE)
  return segs.map((seg, i) => {
    if (i % 2 === 1) {
      const href = seg.includes("@") && !seg.startsWith("http") ? `mailto:${seg}` : seg.startsWith("http") ? seg : `https://${seg}`
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-medium text-brand hover:underline"
        >
          {seg}
        </a>
      )
    }
    return <span key={i}>{highlightText(seg, q)}</span>
  })
}

function highlightText(text: string, q: string): React.ReactNode {
  if (!q.trim()) return text
  const re = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")
  const parts: React.ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(
      <mark key={parts.length} className="rounded bg-brand/25 px-0.5 text-inherit">
        {m[0]}
      </mark>
    )
    last = re.lastIndex
    if (m.index === re.lastIndex) re.lastIndex++
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts.length ? <>{parts}</> : text
}

// Gom các block liền kề cùng "label" thành 1 cụm để render dạng thẻ thông tin liên hệ.
type Group = { kind: "labels"; items: Extract<Block, { kind: "label" }>[] } | { kind: "block"; block: Block }
function groupBlocks(blocks: Block[]): Group[] {
  const out: Group[] = []
  let i = 0
  while (i < blocks.length) {
    if (blocks[i].kind === "label") {
      const items: Extract<Block, { kind: "label" }>[] = []
      while (i < blocks.length && blocks[i].kind === "label") {
        items.push(blocks[i] as Extract<Block, { kind: "label" }>)
        i++
      }
      out.push({ kind: "labels", items })
    } else {
      out.push({ kind: "block", block: blocks[i] })
      i++
    }
  }
  return out
}

function DocBody({ body, q }: { body: string; q: string }) {
  const groups = useMemo(() => groupBlocks(parseDoc(body)), [body])
  return (
    <div className="max-w-[80ch] text-[15.5px] leading-[1.75] text-stone-700 dark:text-stone-200">
      {groups.map((g, i) => {
        if (g.kind === "labels")
          return (
            <dl
              key={i}
              className="my-4 grid gap-x-4 gap-y-2 rounded-xl border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-700 dark:bg-stone-900/40 sm:grid-cols-[max-content_1fr]"
            >
              {g.items.map((it, j) => (
                <div key={j} className="contents">
                  <dt className="font-medium text-stone-500 dark:text-stone-400">{it.label}</dt>
                  <dd className="text-stone-700 dark:text-stone-200">{renderInline(it.value, q)}</dd>
                </div>
              ))}
            </dl>
          )
        const b = g.block
        if (b.kind === "heading")
          return (
            <h3
              key={i}
              className="mb-2.5 mt-7 border-l-[3px] border-brand pl-3 text-[17px] font-semibold leading-snug text-stone-900 first:mt-0 dark:text-stone-50"
            >
              {renderInline(b.text, q)}
            </h3>
          )
        if (b.kind === "step")
          return (
            <div key={i} className="mb-3 flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-[13px] font-semibold text-brand">
                {b.num.replace(".", "")}
              </span>
              <p className="min-w-0 pt-0.5">{renderInline(b.text, q)}</p>
            </div>
          )
        if (b.kind === "para")
          return (
            <p key={i} className="mb-3.5">
              {renderInline(b.text, q)}
            </p>
          )
        return null
      })}
    </div>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState<string>(DOCS[0]?.id ?? "")
  const [query, setQuery] = useState("")
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    applyThemeFromParam()
  }, [])

  const nq = normalize(query)
  // Doc nào chứa từ khóa (để đánh dấu trong danh sách).
  const matchCount = useMemo(() => {
    const map: Record<string, number> = {}
    if (nq) {
      for (const d of DOCS) {
        const hay = normalize(d.title + " " + d.summary + " " + d.body)
        let c = 0
        let idx = hay.indexOf(nq)
        while (idx !== -1) {
          c++
          idx = hay.indexOf(nq, idx + nq.length)
        }
        map[d.id] = c
      }
    }
    return map
  }, [nq])

  // Khi tìm, tự nhảy tới doc có NHIỀU kết quả nhất.
  useEffect(() => {
    if (nq) {
      const best = [...DOCS].filter((d) => matchCount[d.id] > 0).sort((a, b) => matchCount[b.id] - matchCount[a.id])[0]
      if (best) setActiveId(best.id)
    }
  }, [nq]) // eslint-disable-line react-hooks/exhaustive-deps

  const active: RegDoc | undefined = DOCS.find((d) => d.id === activeId)

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 })
  }, [activeId])

  return (
    <div className="w-full px-4 py-5 sm:px-6 lg:px-8 text-stone-800 dark:text-stone-100">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-stone-900 dark:text-white">Quy định &amp; Hướng dẫn thư viện</h1>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Đọc trực tiếp các tài liệu quy định, hướng dẫn của Thư viện NEU
            </p>
          </div>
        </div>
        <a
          href={ASSISTANT_URL}
          target="_top"
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand/90"
          title="Hỏi trợ lý AI về quy định, hướng dẫn"
        >
          <MessageCircleQuestion className="h-4 w-4" /> Hỏi trợ lý AI
        </a>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm trong quy định & hướng dẫn…"
          className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-9 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-stone-700 dark:bg-stone-800"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
            title="Xóa"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-[300px_1fr]">
        {/* Danh sách tài liệu */}
        <aside className="space-y-2">
          {DOCS.map((d) => {
            const Icon = ICONS[d.icon] ?? FileText
            const isActive = d.id === activeId
            const mc = matchCount[d.id] || 0
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveId(d.id)}
                className={`w-full rounded-xl border p-3 text-left transition-colors ${
                  isActive
                    ? "border-brand bg-brand/5 ring-1 ring-brand/20"
                    : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:hover:bg-stone-700/50"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className={`mt-0.5 shrink-0 ${isActive ? "text-brand" : "text-stone-400"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-800 dark:text-stone-100">{d.title}</div>
                    <div className="mt-0.5 line-clamp-2 text-xs text-stone-500 dark:text-stone-400">{d.summary}</div>
                    {nq && (
                      <div className="mt-1 text-xs font-medium text-brand">
                        {mc > 0 ? `${mc} kết quả` : "không có"}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            )
          })}
          <p className="px-1 pt-2 text-xs text-stone-400">
            Nguồn: tài liệu quy định &amp; hướng dẫn của Thư viện NEU. Cần hỏi nhanh? Dùng{" "}
            <a href={ASSISTANT_URL} target="_top" className="text-brand hover:underline">
              trợ lý Quy định hướng dẫn
            </a>
            .
          </p>
        </aside>

        {/* Nội dung tài liệu */}
        <main
          ref={contentRef}
          className="max-h-[calc(100vh-220px)] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-700 dark:bg-stone-800 sm:p-7 print:max-h-none print:border-0 print:shadow-none"
        >
          {active ? (
            <article>
              <div className="mb-4 flex items-start justify-between gap-3 border-b border-stone-100 pb-4 dark:border-stone-700">
                <h2 className="text-lg font-bold text-stone-900 dark:text-white sm:text-xl">{active.title}</h2>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="shrink-0 rounded-lg border border-stone-200 p-2 text-stone-500 hover:bg-stone-50 dark:border-stone-600 dark:hover:bg-stone-700 print:hidden"
                  title="In tài liệu"
                >
                  <Printer className="h-4 w-4" />
                </button>
              </div>
              <DocBody body={active.body} q={query} />
            </article>
          ) : (
            <div className="py-16 text-center text-stone-400">Chọn một tài liệu để đọc.</div>
          )}
        </main>
      </div>
    </div>
  )
}
