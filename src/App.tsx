import { useState, useMemo, useEffect, useRef } from "react"
import { BookOpen, Building2, FileCheck2, Search, FileText, MessageCircleQuestion, X, Printer } from "lucide-react"
import { DOCS, type RegDoc } from "./content"

const ICONS: Record<string, typeof FileText> = { BookOpen, Building2, FileCheck2, Search, FileText }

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

// Nhận diện dòng tiêu đề (mục): bắt đầu bằng "1.", "I.", hoặc IN HOA ngắn.
function isHeading(line: string): boolean {
  if (line.length > 100) return false
  if (/^(\d+(\.\d+)*\.?|[IVXLC]+\.)\s+\S/.test(line)) return true
  const letters = line.replace(/[^A-Za-zÀ-ỹĐđ]/g, "")
  if (letters.length >= 6 && letters === letters.toUpperCase()) return true
  return false
}

function highlight(text: string, q: string): React.ReactNode {
  if (!q.trim()) return text
  const nq = q.trim()
  const re = new RegExp(nq.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")
  const parts: React.ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(
      <mark key={parts.length} className="rounded bg-brand/20 px-0.5">
        {m[0]}
      </mark>
    )
    last = re.lastIndex
    if (m.index === re.lastIndex) re.lastIndex++
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts.length ? <>{parts}</> : text
}

// Text từ Word→chunk mất ngắt đoạn → tách lại thành khối: ngắt trước mục đánh số (1. / 2.1.)
// và trước tiêu đề IN HOA, để dễ đọc thay vì một khối chữ liền.
function splitBlocks(body: string): string[] {
  let t = body.replace(/\r/g, "").replace(/\n+/g, " ").replace(/\s{2,}/g, " ")
  t = t.replace(/\s(?=\d+(?:\.\d+)*\.\s+[A-ZÀ-Ỹ])/g, "\n") // trước "1. Chữ hoa"
  t = t.replace(/\s(?=[IVXLC]+\.\s+[A-ZÀ-Ỹ])/g, "\n") // trước "II. Chữ hoa"
  return t.split("\n").map((l) => l.trim()).filter(Boolean)
}

function DocBody({ body, q }: { body: string; q: string }) {
  const lines = useMemo(() => splitBlocks(body), [body])
  return (
    <div className="space-y-2.5 leading-relaxed text-[15px] text-stone-700 dark:text-stone-200">
      {lines.map((line, i) =>
        isHeading(line) ? (
          <h3 key={i} className="pt-3 text-base font-semibold text-stone-900 dark:text-stone-50">
            {highlight(line, q)}
          </h3>
        ) : (
          <p key={i}>{highlight(line, q)}</p>
        )
      )}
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
    <div className="mx-auto max-w-6xl px-4 py-5 text-stone-800 dark:text-stone-100">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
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
