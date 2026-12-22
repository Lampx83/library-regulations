// Nội dung Quy định & Hướng dẫn thư viện NEU — biên soạn ngắn gọn, đầy đủ.
// Nguồn: tài liệu Trung tâm Thông tin – Thư viện NEU + thư viện số dlib.neu.edu.vn.
export type RegDoc = { id: string; title: string; summary: string; icon: string; body: string }

export const DOCS: RegDoc[] = [
  {
    id: "gioi-thieu",
    title: "Giới thiệu & Thông tin liên hệ",
    summary: "Địa chỉ, giờ mở cửa, liên hệ và cơ sở vật chất của Thư viện NEU.",
    icon: "Building2",
    body: `Trung tâm Thông tin – Thư viện (Thư viện Phạm Văn Đồng), thành lập năm 1956, là đơn vị phục vụ trực tiếp hoạt động đào tạo, nghiên cứu và học tập của cán bộ, giảng viên, sinh viên, học viên Đại học Kinh tế Quốc dân. Thư viện cung cấp tài liệu in (sách, báo, tạp chí) và hệ thống tài nguyên điện tử, thư viện số hiện đại.
Không gian mở hiện đại (tòa nhà mới khánh thành 2022) 5 tầng, khoảng 10.000 m², khoảng 1.000 chỗ ngồi, kho sách mở và 20 phòng đọc nhóm.
Địa chỉ: 207 Giải Phóng, Đồng Tâm, Quận Hai Bà Trưng, Hà Nội
Điện thoại: (84)24.36.280.280 / (84)24.38.695.992
Email: lic@neu.edu.vn
Cổng thư viện: https://neulib.neu.edu.vn
Thư viện số: https://dlib.neu.edu.vn
Giờ mở cửa: Thứ Hai – Thứ Sáu 07h30–21h30; Thứ Bảy 07h30–17h00 (chưa có thông tin về giờ Chủ nhật và ngày lễ)
Tiện ích: cổng nhận diện khuôn mặt và mã QR, máy mượn trả sách tự động, phòng đọc nhóm, phòng hội thảo, máy tính tra cứu.`,
  },
  {
    id: "muon-tra",
    title: "Mượn, trả, gia hạn và phí phạt",
    summary: "Số cuốn, thời hạn mượn, đặt cọc, phạt quá hạn, máy mượn trả tự động, đặt mượn.",
    icon: "ListChecks",
    body: `1. Số cuốn và thời hạn mượn
Sinh viên hệ chính quy: tối đa 3 cuốn/lần với sách tiếng Việt, trong 14 ngày. Sách tiếng nước ngoài đọc tại chỗ.
Cán bộ, giảng viên: tối đa 5 cuốn/lần (3 cuốn tiếng Việt và 2 cuốn tiếng Anh), trong 21 ngày. Cán bộ, giảng viên được mượn về cả sách tiếng Anh.
Học viên cao học, nghiên cứu sinh, sinh viên hệ không chính quy, cán bộ và giáo viên hợp đồng ngắn hạn: tối đa 3 cuốn/lần với sách tiếng Việt, trong 7 ngày, phải ký cược tiền theo quy định. Sách tiếng nước ngoài đọc tại chỗ.

2. Đặt cọc và phí phạt
Khi đăng ký dịch vụ mượn tài liệu, bạn đọc đặt cọc 100.000 đồng; khoản này được hoàn trả khi kết thúc chương trình đào tạo.
Trả quá hạn: phí phạt 2.000 đồng/ngày/tài liệu.
Làm mất hoặc làm hỏng tài liệu: bồi thường theo quy định hiện hành của Thư viện.
Sinh viên, học viên chưa trả đủ tài liệu sẽ chưa được xác nhận đủ điều kiện cấp bằng.

3. Mượn và trả bằng máy tự động
Bạn đọc mượn, trả tài liệu qua hệ thống máy mượn – trả tự động tại Thư viện. Kiểm tra số lượng và tình trạng sách trước khi rời phòng mượn.
Máy đọc barcode tạo từ mã sinh viên. Video «Tạo barcode từ mã sinh viên» và «Hướng dẫn sử dụng máy mượn trả sách tự động» có tại https://neulib.neu.edu.vn/article/slide-video-huong-dan
Máy gặp sự cố: liên hệ thủ thư để được hỗ trợ.

4. Sách nào mượn về được, sách nào chỉ đọc tại chỗ
Mỗi nhan đề thường có nhiều bản. Trên trang tra cứu https://opaclib.neu.edu.vn, bản ghi «Lib Use Only» chỉ đọc tại Thư viện (thường dán nhãn đỏ ở gáy sách); bản ghi «Available» đang sẵn sàng cho mượn về; bản ghi ngày hết hạn là đang có người mượn. Giáo trình cũng theo cách ghi này: được đọc tại chỗ, có bản «Available» thì được mượn về.

5. Gia hạn
Hết thời hạn mà muốn mượn tiếp, bạn đọc phải làm thủ tục gia hạn. Chỉ được mượn tài liệu mới khi đã trả tài liệu cũ.
Nội quy chưa nêu các bước gia hạn, số lần và số ngày được gia hạn. Trước ngày hết hạn, bạn đọc liên hệ thủ thư, gọi (84)24.36.280.280 hoặc gửi thư tới lic@neu.edu.vn để làm thủ tục, tránh bị tính phí phạt.

6. Đặt mượn trước khi sách đang có người mượn
Vào https://neulib.neu.edu.vn, bấm biểu tượng kính lúp, chọn Print Collection, tìm và mở tài liệu, bấm nút «Đặt mượn» màu đỏ, chọn nơi nhận và thời hạn nhận rồi xác nhận.
Xem, sửa hoặc hủy đặt mượn tại Trang cá nhân > Giao dịch lưu thông > Đặt mượn. Quá thời hạn nhận, cán bộ thư viện có thể hủy lượt đặt mượn.

Nguồn: Nội quy thư viện (https://neulib.neu.edu.vn/article/tro-giup/noi-quy-thu-vien) và Hướng dẫn tìm kiếm và khai thác tài liệu in, Trung tâm Thông tin – Thư viện.`,
  },
  {
    id: "dat-phong",
    title: "Đặt phòng đọc nhóm",
    summary: "Ai được đặt phòng nào, thời lượng, check-in, hủy phòng và các mức khóa tài khoản.",
    icon: "Building2",
    body: `1. Phòng và đối tượng
Có 20 phòng đọc nhóm, đánh số 1–20. Phòng 1–15 dành cho sinh viên. Phòng 16–20 chỉ dành cho cán bộ, giảng viên, học viên và nghiên cứu sinh, sinh viên không đặt các phòng này. Cán bộ, giảng viên, học viên và nghiên cứu sinh cũng được đặt phòng 1–15 nếu còn trống.

2. Cách đặt
Đăng nhập https://neulib.neu.edu.vn bằng email NEU, mở mục Đặt phòng (https://neulib.neu.edu.vn/room-reservation), chọn ngày, chọn các ô giờ liền nhau của một phòng rồi xác nhận.
Màu trên lưới giờ: xanh là đang trống, vàng là ô bạn đang chọn, đỏ là phòng bận.
Mỗi ô là 30 phút. Mỗi lần đặt tối thiểu 30 hoặc 60 phút tùy phòng, tối đa 120 phút.
Mỗi bạn đọc chỉ đặt một phòng trong cùng khung giờ và tối đa 2 phòng trong một ngày ở hai khung giờ khác nhau. Muốn đổi phòng hoặc đổi giờ phải hủy lượt đang đặt.
Ai cũng xem được lưới giờ, nhưng phải đăng nhập mới đặt được phòng.
Thứ Bảy: Thư viện mở cửa 07h30–17h00, chính sách đặt phòng không loại trừ Thứ Bảy. Chủ nhật: chưa có thông tin công bố về việc mở cửa hay đặt phòng, xem ô trống trên lưới giờ hoặc hỏi lễ tân.

3. Chờ duyệt hay được ngay
Phòng «cần xác nhận của Thư viện» (Need library confirmation): cán bộ thư viện phê duyệt thì lượt đặt mới có hiệu lực.
Phòng «không cần xác nhận» (Automatic confirmation): được giữ chỗ ngay sau khi đặt.
Xem lại phòng đã đặt: đăng nhập https://neulib.neu.edu.vn rồi bấm biểu tượng Trang cá nhân, lịch đặt phòng được lưu trong hồ sơ cá nhân. (Mục «Đặt mượn» là đặt mượn sách, không phải đặt phòng.)

4. Check-in và check-out
Check-in tại quầy lễ tân (tầng 1), từ 15 phút trước đến 15 phút sau giờ bắt đầu. Quá thời gian này, phòng được trả về trạng thái trống cho người khác.
Dùng xong hoặc về sớm, bạn check-out tại quầy lễ tân; hết giờ đã đặt thì hệ thống tự check-out.

5. Hủy phòng và khóa tài khoản
Không còn nhu cầu thì phải hủy trên hệ thống; không hủy sẽ bị khóa quyền dùng dịch vụ phòng đọc nhóm trong 1 tháng (Nội quy, Điều 9).
Quá 3 lần được duyệt mà không đến check-in: khóa cả tài khoản sử dụng thư viện trong 1 tháng (quy định phòng học nhóm, Điều 4).
Cho người khác dùng tài khoản để đặt phòng: khóa tài khoản 1 năm và báo cáo về Đại học.

6. Gặp lỗi khi đặt
Các điểm nên kiểm tra: đã đăng nhập chưa; phòng có đúng đối tượng không (sinh viên: phòng 1–15); số ô đã chọn có đủ thời lượng tối thiểu của phòng không; đã đủ 2 phòng trong ngày chưa.
Bấm vào ô mà không đổi màu thì thử tải lại trang, đăng nhập lại hoặc đổi trình duyệt. Vẫn không được thì báo quầy lễ tân, gọi (84)24.36.280.280 hoặc gửi thư tới lic@neu.edu.vn.

Nguồn: Hướng dẫn đặt phòng (https://neulib.neu.edu.vn/article/tro-giup/huong-dan-dat-phong) và Nội quy thư viện, Điều 9.`,
  },
  {
    id: "so-do-kho",
    title: "Sơ đồ tầng, kho và giá sách",
    summary: "Tầng nào có gì, giá sách theo chuyên ngành, cách đọc vị trí và ký hiệu xếp giá.",
    icon: "Search",
    body: `1. Các tầng
Thư viện có 5 tầng. Tầng 1 đến tầng 3 là kho sách mở, bạn đọc tự lấy sách trên giá, không cần báo nhân viên. Tầng 4 là kho luận văn, luận án, chuyên đề tốt nghiệp và đề tài nghiên cứu khoa học.

2. Tầng 1
Quầy lễ tân (check-in phòng, hỗ trợ), báo, tạp chí, phòng đọc nhóm, phòng hội thảo, kho sách ngoại văn.
Giá sách: Marketing; Thuế; Luật; Logic, Địa lý, Quân sự; Kinh tế bảo hiểm, Kinh tế đầu tư; Thống kê kinh tế, Giá cả, Khoa học dự báo, Tin học; Xã hội học; Hồ Chí Minh, Kinh tế chính trị, Mác – Ăngghen, Lênin; Lịch sử Đảng; Lịch sử, Kinh tế tri thức, Xây dựng và đô thị; Kinh tế phát triển, Khoa học công nghệ, Kinh tế thế giới, Kinh tế quốc tế; Kinh tế nông nghiệp; Kinh tế công nghiệp, Tôn giáo, Kinh tế môi trường.

3. Tầng 2
Giá sách: Ngân hàng – Tài chính; Khoa học quản lý; Kế toán – Kiểm toán; Bất động sản; Toán; Thuế; Kinh tế phát triển, Kinh tế quốc tế; Kinh tế quản lý đô thị, Kinh tế tài nguyên môi trường; Kinh tế doanh nghiệp; Lịch sử Đảng, Triết học, Tư tưởng Hồ Chí Minh, Chủ nghĩa xã hội khoa học; Quân sự; Chính trị xã hội; Công nghệ thông tin; Văn hóa xã hội; Kinh tế du lịch – khách sạn.
Phòng đọc cổ điển và kho sách ngoại văn.

4. Tầng 3
Giá sách: Kinh tế học; Quản trị nhân lực; Thương mại quốc tế, Kinh tế thương mại; Quan hệ quốc tế; Logistics; Kỹ năng; Giáo dục; Tâm lý; Ngôn ngữ – Từ điển; Kinh tế nông nghiệp.
Phòng đọc, cabin đọc, cầu thang lên kho luận văn, luận án, chuyên đề tốt nghiệp.

5. Tìm đúng cuốn trên giá
Tra cuốn sách tại https://opaclib.neu.edu.vn hoặc hỏi trợ lý AI Thư viện. Mỗi bản sách có: Barcode (mã vạch của bản sách), Location (kho), Call No. (ký hiệu xếp giá in trên gáy sách) và Status (tình trạng).
Ký hiệu T1, T2, T4 đi sau tên kho chỉ tầng. Ví dụ «Kho sách Việt văn T2» là kho sách tiếng Việt ở tầng 2, «Kho Luận văn luận án T4.1» ở tầng 4.
Đến kho, tìm dãy có ký hiệu xếp giá gần nhất rồi dò theo số tăng dần. Không thấy sách thì đưa barcode cho thủ thư.

Sơ đồ tương tác: https://neulib.neu.edu.vn/article/so-do-gia-sach
Lưu ý: sách có thể được sắp xếp lại, vị trí cuối cùng theo chỉ dẫn tại Thư viện.`,
  },
  {
    id: "ra-vao-the",
    title: "Ra vào thư viện và thẻ bạn đọc",
    summary: "Nhận diện khuôn mặt, mã QR trên NEU Student App, thẻ cho bạn đọc ngoài trường.",
    icon: "FileCheck2",
    body: `1. Ra vào thư viện
Cổng thư viện dùng nhận diện khuôn mặt hoặc mã QR cá nhân trên ứng dụng NEU Student App (áp dụng từ 02/01/2024). Người học được mang ba lô, túi vào thư viện.
Sinh viên cài NEU Student App, tải ảnh căn cước công dân mặt trước và chụp ảnh khuôn mặt để xác thực. Hướng dẫn: https://bit.ly/neustudentapp hoặc https://neulib.neu.edu.vn/article/neu-student-app

2. Xác thực không thành công
Kiểm tra số căn cước trên hệ thống quản lý sinh viên đã đúng chưa; ảnh căn cước phải rõ, đủ bốn góc, không chụp từ bản photo; ảnh khuôn mặt rõ nét, giống ảnh thẻ.

3. Dùng tài khoản đúng quy định
Không cho mượn hoặc dùng thông tin xác thực của người khác. Dữ liệu xác thực chỉ dùng để quản lý, vận hành và bảo đảm an ninh của Thư viện.

4. Bạn đọc ngoài Đại học Kinh tế Quốc dân
Người ngoài được dùng thư viện khi có giấy giới thiệu của cơ quan chủ quản và căn cước công dân, nộp lệ phí ký cược và phí dịch vụ theo quy định của Thư viện. Thẻ bạn đọc đăng ký trực tuyến, tài khoản cấp theo kỳ hạn. Trang đăng ký: https://neulib.neu.edu.vn/article/dang-ky-the-ban-doc
Mức ký cược và phí dịch vụ chưa được công bố trên trang này; hỏi trước qua lic@neu.edu.vn hoặc (84)24.36.280.280.

Nguồn: Thông báo 46/TB-UDCNTT ngày 21/12/2023 và Nội quy thư viện (https://neulib.neu.edu.vn/article/tro-giup/noi-quy-thu-vien).`,
  },
  {
    id: "quy-dinh-su-dung",
    title: "Nội quy thư viện",
    summary: "Những điều cần biết khi đọc tài liệu và sử dụng thư viện.",
    icon: "ListChecks",
    body: `1. Khi vào thư viện
Giữ trật tự, vệ sinh, trang phục gọn gàng. Không hút thuốc, uống rượu, không mang đồ ăn và nước có màu, không mang chất cháy nổ.
Được mang laptop, điện thoại, máy tính bảng để học.

2. Đọc tại chỗ
Sách ở kho mở: tự chọn trên giá, mỗi lần lấy không quá 2 cuốn, đọc xong xếp lại đúng vị trí cũ. Không cần báo nhân viên khi đọc tại chỗ.
Báo, tạp chí: mỗi lần lấy không quá 3 tên, không mang ra ngoài phòng.
Máy tính tra cứu chỉ dùng để tìm tin.

3. Sao chụp và bản quyền
Được chụp, sao chép trong phạm vi học tập, nghiên cứu và theo pháp luật về bản quyền. Cần sao chép báo, tạp chí thì đăng ký với thủ thư.
Tài nguyên điện tử không được dùng cho mục đích thương mại.

4. Giữ gìn tài liệu
Không mang tài liệu ra khỏi phòng đọc khi chưa làm thủ tục. Không tráo đổi vị trí, cắt xén, đánh dấu, viết vào tài liệu.

5. Xử lý vi phạm
Tùy mức độ: nhắc nhở, cảnh cáo; đình chỉ quyền sử dụng thư viện từ 10 ngày đến vĩnh viễn; bồi thường; đề nghị Đại học kỷ luật.

6. Góp ý
Hòm thư góp ý tại Thư viện hoặc lic@neu.edu.vn; ghi rõ mã sinh viên, họ tên, lớp hoặc đơn vị.

Nguồn: Nội quy thư viện ngày 05/01/2023 (https://neulib.neu.edu.vn/article/tro-giup/noi-quy-thu-vien).`,
  },
  {
    id: "tai-khoan-csdl",
    title: "Đăng nhập, thư viện số và FiinPro",
    summary: "Tài khoản dùng để đăng nhập, đọc tài liệu số, NEU Book Reader, FiinProX từ xa.",
    icon: "BookOpen",
    body: `1. Tài khoản đăng nhập
Cổng thư viện (https://neulib.neu.edu.vn), thư viện số và các cơ sở dữ liệu đều đăng nhập bằng tài khoản email NEU của cá nhân, mật khẩu là mật khẩu của email đó. Video hướng dẫn dùng Microsoft Authenticator: https://neulib.neu.edu.vn/article/slide-video-huong-dan
Không chia sẻ hoặc cho người khác dùng tài khoản.

2. Đọc tài liệu trên thư viện số
Vào https://neulib.neu.edu.vn, bấm biểu tượng tìm kiếm rồi chọn Repository, hoặc chọn Tài nguyên điện tử > Thư viện số.
Nhập từ khóa, nhan đề hoặc tác giả, chọn tài liệu, đăng nhập email NEU để đọc. Một số bộ sưu tập chỉ hiện sau khi đăng nhập.

3. Ứng dụng NEU Book Reader
Trên Android, iOS: tải «Neu Book Reader» từ CH Play hoặc App Store. Trên Windows: tải từ biểu tượng Windows tại https://dlib.neu.edu.vn
Đăng nhập, tìm tài liệu, bấm mượn hoặc tải để đọc; có thể đánh dấu trang, ghi chú, tô sáng. Có thể quét mã QR ở trang chi tiết tài liệu để mở nhanh trên điện thoại. Đọc xong bấm Trả.

4. FiinProX
Dữ liệu doanh nghiệp, tài chính và vĩ mô Việt Nam.
Ở nhà vẫn dùng được: từ máy của mình, bạn điều khiển từ xa một máy tính dùng chung của Thư viện bằng phần mềm UltraViewer, rồi mở FiinProX trên máy đó. Vì là máy và tài khoản dùng chung, cần ghi lịch sử dụng vào bảng Timesheet để không bị ngắt kết nối.
Các bước và thông tin truy cập có tại: https://neulib.neu.edu.vn/article/tro-giup/huong-dan-dang-nhap-tu-xa-de-dung-fiinprox`,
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
    id: "nop-chuyen-de-thac-si",
    title: "Nộp luận văn / chuyên đề tốt nghiệp",
    summary: "Các bước nộp trực tuyến và 5 file cần có.",
    icon: "FileCheck2",
    body: `1. Chuẩn bị hồ sơ
Tải và điền các mẫu do thư viện cung cấp: Phiếu thu và Bản cam kết; mang theo khi nộp bản in.

2. Đăng nhập thư viện số
Truy cập https://dlib.neu.edu.vn, đăng nhập bằng email NEU (MÃHỌCVIÊN@st.neu.edu.vn).

3. Tạo bài nộp
Vào "Trang cá nhân", bấm nút thêm tài liệu ("+"), chọn bộ sưu tập "Nộp Chuyên đề tốt nghiệp/Đề án tốt nghiệp trực tuyến".

4. Nhập thông tin
Điền đầy đủ tên tác giả, mã học viên, người hướng dẫn, nhan đề, năm xuất bản, số trang; thiếu thông tin có thể bị từ chối.

5. Tải lên 5 file, đặt tên theo mã học viên (ví dụ CH310001)
Toàn văn đề án, định dạng PDF: CH310001.pdf
Tóm tắt đề án, định dạng Word: CH310001_abstract.docx
Trang scan Turnitin có chữ ký học viên, sau khi sửa theo kết luận của Hội đồng: CH310001_turnitin.pdf
Bản giải trình chỉnh sửa (mẫu C15) có chữ ký giảng viên hướng dẫn: CH310001_giaitrinh.pdf
Bản cam đoan bài nộp là bản cuối cùng, có chữ ký học viên: CH310001_scan.pdf

6. Hoàn tất
Kiểm tra lại thông tin và hoàn tất bài nộp trên hệ thống. Cần hỗ trợ thì liên hệ lic@neu.edu.vn. Video: https://neulib.neu.edu.vn/article/slide-video-huong-dan`,
  },
]
