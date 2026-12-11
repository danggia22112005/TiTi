# Test Cases Specification — TiTi Agency / Growth Studio

> **Phiên bản:** 1.0  
> **Công cụ kiểm thử:** Vitest (Unit & API Integration Tests) + Playwright (End-to-End Tests)  
> **Môi trường kiểm thử:** Next.js App Router + Prisma ORM + SQLite Local (`prisma/dev.db`)

---

## 1. Kiểm thử UI/UX & Responsive (Landing Page & Public Routes)

| ID | Chức năng | Các bước thực hiện | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| **TC-UI-01** | Hiển thị đầy đủ các section Landing Page (`/`) | 1. Mở trang chủ `/`<br>2. Cuộn lần lượt từ đầu đến cuối trang | Hiển thị đủ Navbar, Hero (CTA + Growth Snapshot), Trust Bar & Metrics, Services (4 dịch vụ từ DB), Case Studies (4 dự án từ DB), Process (4 bước), Testimonials (4 đánh giá), FAQ Accordion, Booking CTA Form và Footer (kèm Disclaimer). |
| **TC-UI-02** | Điều hướng & tương tác FAQ Accordion | 1. Tại section FAQ trên `/`, bấm vào câu hỏi thứ 2<br>2. Bấm lại chính câu hỏi đó | Câu trả lời mở ra mượt mà (`aria-expanded="true"`), câu hỏi trước đóng lại; bấm lần nữa sẽ thu gọn (`aria-expanded="false"`). |
| **TC-UI-03** | Lọc & tìm kiếm Case Studies (`/case-studies`) | 1. Truy cập `/case-studies`<br>2. Chọn bộ lọc ngành hàng (vd: `FinTech & Coaching`) hoặc nhập từ khóa vào ô tìm kiếm<br>3. Bấm "Đặt lại bộ lọc" khi không có kết quả | Danh sách Case Studies cập nhật động qua `/api/case-studies`, chỉ hiển thị dự án khớp điều kiện; hiển thị trạng thái rỗng lịch sự khi không có kết quả. |
| **TC-UI-04** | Xem chi tiết Case Study (`/case-studies/[slug]`) | 1. Bấm vào 1 thẻ Case Study từ trang chủ hoặc `/case-studies`<br>2. Quan sát nội dung chi tiết | Điều hướng đúng `/case-studies/[slug]`, hiển thị đầy đủ ảnh bìa, bảng KPI metrics, 3 phần *Challenge / Solution / Results*, dịch vụ liên quan, đánh giá khách hàng (nếu có) và nút CTA đặt lịch. |
| **TC-UI-05** | Truyền sẵn dịch vụ từ `/services` sang `/contact` | 1. Mở `/services`<br>2. Bấm nút "Đăng ký tư vấn" ở 1 gói dịch vụ | Điều hướng tới `/contact?service=<serviceId>` và dropdown "Dịch vụ quan tâm" tự động chọn đúng dịch vụ đó. |
| **TC-UI-06** | Responsive trên Mobile (`375x812`) | 1. Đặt viewport về `375x812`<br>2. Mở trang `/` và bấm nút Hamburger menu<br>3. Kiểm tra thanh cuộn ngang (`scrollWidth <= clientWidth`) | Menu mobile drawer mở/đóng mượt, bố cục xếp cột gọn gàng, không bị vỡ layout hoặc tràn ngang. |
| **TC-UI-07** | Trang 404 cho đường dẫn không tồn tại | 1. Truy cập `/case-studies/slug-khong-ton-tai-999` | Trả về HTTP 404 kèm giao diện Not Found tối giản và nút quay về trang chủ. |

---

## 2. Kiểm thử Form Validation (Booking / Contact & Admin Forms)

| ID | Chức năng | Các bước thực hiện | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| **TC-VAL-01** | Validate họ tên, email, nội dung bắt buộc trên Booking Form | 1. Truy cập `/contact`<br>2. Để trống hoặc nhập email sai định dạng (`not-an-email`) và nội dung < 10 ký tự<br>3. Bấm nút Gửi | API trả về `400 Bad Request` (`VALIDATION_ERROR`), form hiển thị thông báo lỗi cụ thể ngay dưới từng trường (`fullName`, `email`, `message`), không tạo bản ghi trong DB. |
| **TC-VAL-02** | Validate ngày đặt lịch Discovery Call ở quá khứ | 1. Chọn tab `Đặt Discovery Call`<br>2. Chọn `preferredDate` là một thời điểm trong quá khứ (vd: năm 2020)<br>3. Điền các trường còn lại hợp lệ và gửi | Zod validator từ chối với lỗi `"Thời gian đặt lịch phải ở tương lai"` (HTTP `400`). |
| **TC-VAL-03** | Chuyển đổi chế độ tab Discovery Call / Liên hệ chung | 1. Chuyển sang tab `Liên hệ chung` (`GENERAL_CONTACT`)<br>2. Điền đầy đủ thông tin và gửi | Ẩn các ô chọn ngày gọi & múi giờ; gửi thành công (HTTP `201`) với `type = "GENERAL_CONTACT"`, hiển thị thông báo thành công kèm mã yêu cầu. |
| **TC-VAL-04** | Validate Slug, URL & Rating bằng Zod | 1. Gọi validator tạo Service/Case Study với `slug` chứa khoảng trắng/chữ hoa (`Invalid Slug!`) hoặc `coverImageUrl` không hợp lệ (`ftp://bad`)<br>2. Gọi validator tạo Testimonial với `rating = 6` | Zod ném `ZodError` tương ứng cho các trường `slug`, `coverImageUrl`, `rating`. |

---

## 3. Kiểm thử API CRUD & Xác thực (`/api/*`)

| ID | Chức năng | Các bước thực hiện | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| **TC-API-01** | Admin Login / Me / Logout (`/api/auth/*`) | 1. `POST /api/auth/login` với mật khẩu sai<br>2. `POST /api/auth/login` với tài khoản hợp lệ<br>3. `GET /api/auth/me` có và không có cookie<br>4. `POST /api/auth/logout` | Sai mật khẩu trả `401`; đúng mật khẩu trả `200` + `Set-Cookie: admin_session` (`HttpOnly`); `/me` trả thông tin user khi có cookie và `401` khi thiếu; `/logout` xóa cookie (`maxAge=0`). |
| **TC-API-02** | Services CRUD (`/api/services`, `/api/services/[id]`) | 1. `GET /api/services` (public)<br>2. `POST /api/services` (admin) tạo mới<br>3. `GET /api/services/[slug]` và `PUT /api/services/[id]`<br>4. `DELETE /api/services/[id]` | Trả lần lượt `200`, `201`, `200`, `200`; `deliverables` được parse thành mảng `string[]`; xóa xong gọi lại `GET` trả `404`. |
| **TC-API-03** | Case Studies CRUD + M:N Services (`/api/case-studies`) | 1. `GET /api/case-studies?industry=...&search=...`<br>2. `POST /api/case-studies` kèm `metrics[]` và `serviceIds[]`<br>3. `GET /api/case-studies/[slug]`<br>4. `PUT /api/case-studies/[id]` đổi trạng thái & danh sách `serviceIds`<br>5. `DELETE /api/case-studies/[id]` | Tạo/cập nhật đồng bộ đúng bảng trung gian `case_study_services`, parse đúng mảng `metrics`, hỗ trợ phân trang `meta { page, limit, total, totalPages }`, xóa sạch bản ghi sau test. |
| **TC-API-04** | Testimonials CRUD (`/api/testimonials`) | 1. `GET /api/testimonials?featured=true`<br>2. `POST`, `GET /[id]`, `PUT /[id]`, `DELETE /[id]` với phiên Admin | Toàn bộ CRUD trả đúng status (`200`/`201`) và phản ánh chính xác thay đổi trong DB. |
| **TC-API-05** | Bookings Public Submit & Admin CRM (`/api/bookings`) | 1. `POST /api/bookings` (public) tạo yêu cầu mới<br>2. `GET /api/bookings` (admin) kiểm tra bản ghi mới xuất hiện<br>3. `PUT /api/bookings/[id]` cập nhật `status = "CONTACTED"` và `adminNotes`<br>4. `DELETE /api/bookings/[id]` | Public tạo thành công (`201`, `status = "NEW"`); Admin xem/cập nhật/xóa thành công (`200`). |
| **TC-API-06** | FAQs CRUD (`/api/faqs`) | 1. `GET /api/faqs`<br>2. `POST /api/faqs`, `PUT /api/faqs/[id]`, `DELETE /api/faqs/[id]` (admin) | Tạo, cập nhật, xóa FAQ hoạt động đúng và lọc được theo `category`. |
| **TC-API-07** | Admin Dashboard Stats (`/api/admin/stats`) | 1. Gọi `GET /api/admin/stats` khi chưa đăng nhập<br>2. Gọi lại với phiên Admin | Trả `401` khi chưa đăng nhập; trả `200` gồm `counts` và tối đa 5 `recentBookings` khi đã đăng nhập. |

---

## 4. Kiểm thử Edge Cases, Bảo mật & Xử lý lỗi

| ID | Chức năng | Các bước thực hiện | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| **TC-EDGE-01** | Truy cập trái phép API & Route `/admin` | 1. Gọi `POST /api/case-studies`, `GET /api/bookings`, `DELETE /api/services/123` không có cookie<br>2. Mở trình duyệt tới `/admin` khi chưa đăng nhập | Toàn bộ API trả `401 UNAUTHORIZED`; truy cập `/admin` bị Middleware chuyển hướng về `/admin/login?redirect=/admin`. |
| **TC-EDGE-02** | Trùng khóa duy nhất (`slug` Conflict) | 1. `POST /api/services` với `slug` đã tồn tại trong DB | Trả về `409 Conflict` với `error.code = "CONFLICT"`. |
| **TC-EDGE-03** | Tài nguyên không tồn tại (`404 Not Found`) | 1. `GET`, `PUT`, `DELETE` tới `/api/case-studies/non-existent-id-xyz` | Trả về `404 Not Found` với `error.code = "NOT_FOUND"`. |
| **TC-EDGE-04** | JSON lỗi cú pháp (Malformed JSON) | 1. Gửi `POST /api/bookings` với body không phải JSON hợp lệ (`"{invalid"`) | Trả về `400 Bad Request` (`VALIDATION_ERROR`), không crash server (`500`). |
| **TC-EDGE-05** | Chống Spam bằng Honeypot (`websiteHp`) | 1. Gửi `POST /api/bookings` với trường ẩn `websiteHp: "http://spam-bot.xyz"` | API từ chối ngay với `400 Bad Request` (`Spam submission detected`) và không lưu vào DB. |
| **TC-EDGE-06** | Giới hạn tần suất gửi Form (Rate Limiting) | 1. Gửi liên tiếp > 10 request `POST /api/bookings` từ cùng 1 IP trong vòng 60 giây | Request thứ 11 trở đi trả về `429 Too Many Requests` (`RATE_LIMITED`). |
| **TC-EDGE-07** | Khả năng chịu lỗi khi parse JSON chuỗi hỏng | 1. Gọi `parseStringArray("not-json")` và `parseMetricsArray("{bad")` | Hàm helper trả về mảng rỗng `[]` an toàn, không ném unhandled exception. |

---

## 5. Kiểm thử End-to-End (Playwright)

| ID | Chức năng | Các bước thực hiện | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| **TC-E2E-01** | Luồng chính: Trang chủ → Case Study → Gửi Form Liên hệ → Kiểm tra tại `/admin` | 1. Mở `/`, kiểm tra Hero, Services, Case Studies hiển thị<br>2. Bấm vào 1 Case Study, kiểm tra nội dung trang chi tiết<br>3. Điều hướng sang `/contact`, gửi form lỗi để kiểm tra validation, sau đó điền thông tin hợp lệ và gửi<br>4. Truy cập `/admin` (bị redirect `/admin/login`), đăng nhập Admin<br>5. Mở `/admin/bookings`, xác nhận Lead mới hiển thị, mở chi tiết, đổi trạng thái sang `CONTACTED` và xóa lead test | Toàn bộ luồng trơn tru không lỗi console; dữ liệu từ Form public lưu thật vào SQLite và hiển thị ngay trong `/admin/bookings`; trạng thái lưu thành công sau reload. |
| **TC-E2E-02** | Admin Thêm & Xóa Case Study phản ánh lên Public | 1. Đăng nhập `/admin`, vào `/admin/case-studies`<br>2. Tạo Case Study mới ở trạng thái `PUBLISHED`<br>3. Mở trực tiếp `/case-studies/<slug-moi>` xác nhận hiển thị công khai<br>4. Quay lại `/admin/case-studies` xóa bản ghi test | Case Study mới hiển thị đầy đủ trên trang public và biến mất hoàn toàn sau khi xóa ở Admin. |
| **TC-E2E-03** | Kiểm thử Responsive Mobile | 1. Mở `/` trên viewport `375x812`<br>2. Mở/đóng mobile menu và kiểm tra không có tràn ngang | Không có thanh cuộn ngang, menu mobile hoạt động chính xác. |
