BHXH Tool v2.2 — GitHub Pages

NỘI DUNG
- index.html: giao diện web
- script.js: công thức, tính toán, thống kê và xuất dữ liệu
- Không cần build hoặc cài đặt package. Có thể đưa các tệp này vào thư mục được publish bởi GitHub Pages.

BẬT ĐẾM TRUY CẬP VỚI GOATCOUNTER
1. Tạo site/tài khoản GoatCounter tại https://www.goatcounter.com/ và thêm đúng domain GitHub Pages của bạn (ví dụ ten-user.github.io hoặc ten-user.github.io/ten-repo, theo cách GoatCounter yêu cầu).
2. Trong cài đặt site GoatCounter, bật “Allow adding visitor counts on your website” để cho phép hiển thị tổng lượt xem.
3. Mở script.js, tìm CONFIG ở đầu tệp và sửa:
   goatCounterSiteCode: ''
   thành mã site của bạn, ví dụ:
   goatCounterSiteCode: 'ma-site-cua-ban'
   Chỉ điền subdomain/site code do GoatCounter cấp, không điền API key hay mật khẩu.
4. Commit/push script.js lên GitHub và chờ Pages deploy. Mở website, kiểm tra dòng “Lượt xem trang”.

Nếu chưa có mã site, số đếm hiện “chưa cấu hình” và không gửi request thống kê. Nếu GoatCounter không phản hồi, công cụ tính vẫn chạy bình thường. Lượt đếm chạy từ trình duyệt đến GoatCounter và được lưu phía dịch vụ; đây là pageview, không phải số người duy nhất. Số tổng có thể trễ do cache. Xem chính sách dịch vụ và cân nhắc thông báo quyền riêng tư phù hợp với website của bạn.

CẤU HÌNH
Đầu script.js, trong CONFIG:
- baseSalary: lương cơ sở (đồng)
- ruralPovertyLine: chuẩn nghèo nông thôn (đồng/tháng)
- minVoluntaryIncome: mức thu nhập BHXH tự nguyện tối thiểu (đồng/tháng)
- interestMonthly: lãi suất tháng dạng số thập phân (0.0031 = 0,31%)
- goatCounterSiteCode: mã site GoatCounter

BHXH_SUPPORT_RATE đặt tỷ lệ hỗ trợ quốc gia theo nhóm; LOCAL_LAOCAI_EXTRA_RATE đặt phần hỗ trợ thêm theo yêu cầu. Các ô cấu hình trên giao diện là readonly, cần sửa giá trị trong script.js rồi deploy lại.

TÍNH NĂNG
- Tính BHXH/BHYT, so sánh 2 kịch bản mức thu nhập trong phần lương hưu.
- Phần ước tính tự đóng 15 năm trừ hỗ trợ theo nhóm trong tối đa 120 tháng đầu; các tháng tiếp theo không trừ hỗ trợ. Mặc định phần lương hưu chọn nhóm bình thường; có thể chọn nhóm khác và điều kiện Lào Cai tại khu vực so sánh.
- “In / lưu PDF” mở hộp thoại in của trình duyệt; người dùng chọn Save as PDF để lưu.
- “Tải kết quả CSV” xuất các kết quả mô phỏng và hai kịch bản để mở trong Excel/Sheets.

Ví dụ kiểm tra: thu nhập 2.200.000 đồng/tháng, mức gốc 22% = 484.000 đồng/tháng; nhóm bình thường được giả định hỗ trợ 20% mức gốc = 96.800 đồng/tháng trong tối đa 120 tháng. Tự đóng 10 năm đầu: 387.200 × 120 = 46.464.000 đồng; 5 năm sau không trừ hỗ trợ: 484.000 × 60 = 29.040.000 đồng; tổng tự đóng 15 năm = 75.504.000 đồng. Đây là phép tính minh họa theo cấu hình của công cụ.

LƯU Ý VỀ PHÁP LÝ VÀ MÔ HÌNH
Ngày ghi nhận phiên bản trong giao diện là 18/12/2026, không đồng nghĩa với ngày xác minh hiệu lực pháp luật. Các công thức và tỷ lệ được cấu hình theo yêu cầu và logic có sẵn của dự án; kết quả chỉ để tham khảo, không phải tư vấn hoặc xác nhận quyền lợi chính thức. Cần kiểm tra các văn bản, mức lương và điều kiện đang có hiệu lực với cơ quan BHXH/BHYT.

BẢO MẬT MÃ NGUỒN
Đây là ứng dụng tĩnh: JavaScript được gửi đến trình duyệt và người dùng có thể xem/copy. Không đưa API key, token hay mật khẩu vào mã client. Minify/obfuscate chỉ làm khó đọc, không ngăn sao chép tuyệt đối. Nếu sau này có thuật toán/dữ liệu thực sự cần giữ kín, cần chuyển phần đó sang backend/serverless thay vì GitHub Pages thuần.
