// Nội dung Quy định & Hướng dẫn thư viện NEU — biên soạn ngắn gọn, đầy đủ.
// Nguồn: tài liệu Trung tâm Thông tin – Thư viện NEU + thư viện số dlib.neu.edu.vn.
export type RegDoc = { id: string; title: string; summary: string; icon: string; body: string }

export const DOCS: RegDoc[] = [
  {
    id: "gioi-thieu",
    title: "Giới thiệu & Thông tin liên hệ",
    summary: "Vị trí, giờ mở cửa, liên hệ và cơ sở vật chất của Thư viện NEU.",
    icon: "Building2",
    body: `Trung tâm Thông tin – Thư viện (Thư viện Phạm Văn Đồng), thành lập năm 1956, là đơn vị phục vụ trực tiếp hoạt động đào tạo, nghiên cứu và học tập của cán bộ, giảng viên, sinh viên, học viên Đại học Kinh tế Quốc dân. Thư viện cung cấp tài liệu in (sách, báo, tạp chí) và hệ thống tài nguyên điện tử, thư viện số hiện đại.
Không gian mở hiện đại (tòa nhà mới khánh thành 2022) với hơn 99.000 đầu sách & tài liệu, 50 phòng học nhóm và hơn 10.000 thiết bị; phục vụ khoảng 700–1.000 lượt bạn đọc mỗi ngày.
Địa chỉ: 207 Giải Phóng, Đồng Tâm, Quận Hai Bà Trưng, Hà Nội
Điện thoại: (84)24.36.280.280 / (84)24.38.695.992
Email: lic@neu.edu.vn
Cổng thư viện: https://neulib.neu.edu.vn
Thư viện số: https://dlib.neu.edu.vn
Giờ mở cửa: Thứ Hai – Thứ Sáu 07h30–21h30; Thứ Bảy theo giờ hành chính
Tiện ích: hệ thống nhận diện khuôn mặt, cổng từ an ninh, phòng đọc nhóm và phòng hội thảo.`,
  },
  {
    id: "dich-vu-tai-nguyen",
    title: "Dịch vụ & Tài nguyên",
    summary: "Các dịch vụ thư viện và danh mục cơ sở dữ liệu, tài nguyên điện tử.",
    icon: "BookOpen",
    body: `1. Dịch vụ thư viện
Đọc tài liệu tại chỗ và mượn/trả tài liệu in.
Đặt và sử dụng phòng học nhóm, phòng hội thảo (qua cổng thư viện).
Hỗ trợ tra cứu, khai thác thông tin và hướng dẫn sử dụng thư viện.
Truy cập tài nguyên điện tử và thư viện số toàn văn.

2. Cơ sở dữ liệu điện tử (mua quyền)
ProQuest Central – Ebook, eTextbook, tạp chí học thuật.
Springer – Ebook và tạp chí (Journal).
Elsevier – Ebook.
Emerald Insight – Tạp chí quản lý, kinh tế.
IGPublishing – Ebook.
SAGE Journals – Tạp chí khoa học xã hội.

3. Tài nguyên nội sinh (thư viện số dlib.neu.edu.vn)
Luận án, luận văn, chuyên đề/đề án tốt nghiệp.
Đề tài nghiên cứu khoa học, Tạp chí Kinh tế & Phát triển.
Tài nguyên giáo dục mở (OER) và sách in Việt/ngoại văn.

Mẹo: dùng công cụ "Tra cứu tài liệu" trên cổng này để tìm nhanh trong toàn bộ danh mục theo tên sách, tác giả hoặc chủ đề.`,
  },
  {
    id: "huong-dan-tim-kiem",
    title: "Hướng dẫn tìm kiếm & khai thác",
    summary: "Cách tra cứu tài liệu trên cổng và trên thư viện số dlib.",
    icon: "Search",
    body: `1. Tra cứu nhanh trên cổng này
Mở công cụ "Tra cứu tài liệu" và nhập tên sách, tác giả, chủ đề hoặc mã tài liệu; lọc kết quả theo loại (sách, tạp chí, ebook, luận văn…).

2. Cổng thư viện chính thức
Truy cập https://neulib.neu.edu.vn: mục "Tài nguyên giấy" để tìm sách in, báo, tạp chí; mục "Tài nguyên điện tử" để tìm e-book, e-journal, bài nghiên cứu của các nhà xuất bản lớn.

3. Thư viện số nội sinh
Truy cập https://dlib.neu.edu.vn, đăng nhập bằng email NEU (dạng MÃHỌCVIÊN@st.neu.edu.vn). Duyệt luận án, luận văn, chuyên đề, tạp chí theo năm, tác giả, nhan đề, chủ đề hoặc loại tài liệu.

4. Mẹo tìm kiếm hiệu quả
Kết hợp từ khóa bằng toán tử AND, OR, NOT.
Dùng dấu * để tìm theo gốc từ (ví dụ: kinh*).
Đặt cụm từ trong dấu ngoặc kép để tìm chính xác.

5. Truy cập tài nguyên điện tử
Với cơ sở dữ liệu mua quyền (ProQuest, Springer, Elsevier…), truy cập trong mạng Trường hoặc đăng nhập tài khoản do thư viện cấp; tuân thủ bản quyền khi tải, sao chép.`,
  },
  {
    id: "nop-chuyen-de-thac-si",
    title: "Nộp luận văn / chuyên đề tốt nghiệp",
    summary: "Các bước nộp trực tuyến luận văn, chuyên đề/đề án tốt nghiệp.",
    icon: "FileCheck2",
    body: `1. Chuẩn bị hồ sơ
Tải và điền các mẫu do thư viện cung cấp: Phiếu thu và Bản cam kết; mang theo khi nộp bản in.

2. Đăng nhập thư viện số
Truy cập https://dlib.neu.edu.vn, đăng nhập bằng email NEU (MÃHỌCVIÊN@st.neu.edu.vn).

3. Tạo bài nộp
Vào "Trang cá nhân", bấm nút thêm tài liệu ("+"), chọn bộ sưu tập "Nộp Chuyên đề tốt nghiệp/Đề án tốt nghiệp trực tuyến".

4. Nhập thông tin & tải file
Điền đầy đủ: tên tác giả, mã học viên, người hướng dẫn, nhan đề, năm xuất bản, số trang. Tải lên file PDF, đặt tên theo mã học viên (ví dụ: CH310001_scan.pdf), bao gồm cả kết luận của Hội đồng theo mẫu.

5. Hoàn tất
Kiểm tra lại thông tin, chấp nhận điều khoản và gửi. Liên hệ thư viện (lic@neu.edu.vn) nếu cần hỗ trợ.`,
  },
  {
    id: "quy-dinh-su-dung",
    title: "Quy định sử dụng thư viện",
    summary: "Những quy định cơ bản khi vào và sử dụng tài nguyên thư viện.",
    icon: "ListChecks",
    body: `Xuất trình thẻ hoặc đăng ký nhận diện khi ra vào; giữ trật tự, yên tĩnh trong phòng đọc.
Bảo quản tài liệu và trang thiết bị; không viết, vẽ, xé hoặc làm hư hỏng tài liệu.
Mượn và trả tài liệu đúng hạn; không tự ý mang tài liệu ra khỏi thư viện khi chưa làm thủ tục.
Không mang đồ ăn, thức uống vào khu vực đọc; không gây ồn, ảnh hưởng người khác.
Tuân thủ quy định bản quyền khi sao chép, tải và sử dụng tài nguyên điện tử.
Tùy mức độ vi phạm, người sử dụng có thể bị áp dụng hình thức xử lý phù hợp theo quy định của thư viện.`,
  },
]
