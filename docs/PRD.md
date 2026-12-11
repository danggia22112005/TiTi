# Product Requirements Document (PRD) — TiTi Agency / Growth Studio

> **Phiên bản:** 1.0  
> **Trạng thái:** Draft — Chờ duyệt kiến trúc & phạm vi  
> **Cảm hứng thiết kế & bố cục:** [DigiTrade Studios](https://www.digitradestudios.com/) (phong cách Growth & Content Studio hiện đại, tập trung chuyển đổi cao, nhấn mạnh số liệu thực tế và đặt lịch Discovery Call)  
> **Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Prisma ORM, PostgreSQL / SQLite (local), Vitest, Playwright

---

## 1. Tổng quan sản phẩm (Product Overview)

### 1.1. Mục tiêu
Xây dựng một nền tảng web **Agency / Creative & Growth Studio** hoàn chỉnh, phục vụ hai nhóm đối tượng chính:
1. **Khách hàng tiềm năng (Visitors / Leads):** Hiểu rõ năng lực studio, xem các dịch vụ cốt lõi, kiểm chứng kết quả qua Case Studies & Testimonials có số liệu đo lường cụ thể, và dễ dàng đặt lịch tư vấn (Discovery Call) hoặc gửi yêu cầu liên hệ.
2. **Đội ngũ quản trị (Studio Admins):** Chủ động thêm/sửa/xóa nội dung (Case Studies, Services, Testimonials, FAQs) và theo dõi, xử lý danh sách khách hàng đặt lịch/liên hệ ngay trên trang Admin nội bộ mà không cần can thiệp code.

### 1.2. Giá trị cốt lõi & định vị
Lấy cảm hứng từ cấu trúc chuyển đổi (high-converting funnel) của **DigiTrade Studios**:
- **Định vị rõ ràng ngay Above-the-Fold:** Tiêu đề mạnh mẽ, đề xuất giá trị đo lường được, nút CTA "Book a Discovery Call" nổi bật cùng video/showreel preview.
- **Chứng thực bằng dữ liệu (Proof-first):** Kết hợp KPI metrics, Case Studies theo cấu trúc *Challenge → Solution → Measurable Results* và Testimonials (text/video).
- **Quy trình minh bạch (How It Works):** Giảm ma sát tâm lý khách hàng thông qua lộ trình hợp tác 4 bước rõ ràng.
- **Minh bạch pháp lý / Kỳ vọng:** Footer có khu vực disclaimer rõ ràng (kết quả case study mang tính tham khảo tùy theo mô hình kinh doanh thực tế).

---

## 2. Nhóm người dùng (User Personas)

| Persona | Mục tiêu chính | Nhu cầu trên website |
| :--- | :--- | :--- |
| **Founder / Creator / Coach (Khách hàng tiềm năng)** | Tìm đối tác làm nội dung, dựng video, thiết kế phễu tăng trưởng doanh thu | Xem nhanh dịch vụ, đọc case study có số liệu ROI, xem đánh giá thật, đặt lịch Discovery Call trong < 60 giây |
| **Marketing Manager (Khách hàng B2B)** | So sánh năng lực các agency để trình sếp duyệt ngân sách | Lọc case study theo ngành/dịch vụ, xem quy trình làm việc, phạm vi deliverables & mức ngân sách tham khảo |
| **Studio Admin / Account Manager** | Cập nhật portfolio, dịch vụ mới và chốt lịch hẹn với lead mới | Đăng nhập an toàn vào `/admin`, CRUD dữ liệu nhanh, cập nhật trạng thái lead (`NEW` → `SCHEDULED` → `QUALIFIED`) và ghi chú nội bộ |

---

## 3. Phạm vi tính năng (Functional Requirements)

### 3.1. Landing Page (`/`) — Cấu trúc Section lấy cảm hứng từ DigiTrade Studios

Trang chủ được thiết kế theo mạch kể chuyện chuyển đổi (narrative conversion flow) từ trên xuống dưới, kết hợp hiệu ứng mượt mà bằng **Framer Motion** (có hỗ trợ `prefers-reduced-motion`):

1. **Sticky Navigation Header:**
   - Logo studio, liên kết điều hướng nhanh (`Services`, `Case Studies`, `Process`, `Testimonials`, `FAQ`), liên kết trang con (`/case-studies`, `/services`, `/contact`).
   - Nút CTA nổi bật: **Book a Call** (cuộn mượt tới form đặt lịch hoặc mở trang `/contact`).
   - Menu Drawer responsive trên thiết bị di động.
2. **Hero Section (Above-the-Fold):**
   - Badge định vị (ví dụ: *Growth & Content Partner for Modern Brands*).
   - Headline kích thước lớn (typographic contrast), subheadline súc tích nêu rõ đối tượng và giá trị.
   - Dual CTA: Primary (**Book a Discovery Call**) + Secondary (**View Case Studies**).
   - Khối Media Showcase: Showreel / VSL preview card hoặc Bento dashboard hiển thị chỉ số tăng trưởng tiêu biểu.
3. **Trust Bar & Impact Metrics:**
   - Marquee logo khách hàng/đối tác chạy vô tận (pause on hover).
   - Dải chỉ số tổng hợp (ví dụ: *50M+ Organic Views*, *\$12M+ Client Revenue Attributed*, *94% Retention Rate*) với hiệu ứng count-up khi cuộn tới.
4. **Services Showcase Section (Dịch vụ cốt lõi):**
   - Hiển thị danh sách các dịch vụ nổi bật (`isFeatured = true`, `isPublished = true`) lấy trực tiếp từ DB (ví dụ: *Content Strategy & Scripting*, *High-Retention Video Editing*, *Thumbnail & Packaging Design*, *Conversion Funnels & Sales Systems*).
   - Bố cục Bento Grid / Cards kèm icon, mô tả ngắn, danh sách deliverables, badge nổi bật và mức giá tham khảo (`Custom Proposal` / mốc khởi điểm).
5. **Featured Case Studies Section (Dự án tiêu biểu):**
   - Hiển thị các Case Studies có `status = PUBLISHED` và `isFeatured = true`.
   - Mỗi card hiển thị: ảnh bìa, tên khách hàng, ngành hàng, 2–3 chỉ số KPI nổi bật (ví dụ: `+240% Revenue`, `9.4% CTR`), tags dịch vụ đã dùng, và liên kết tới trang chi tiết `/case-studies/[slug]`.
6. **How It Works / Growth Process Section (Quy trình 4 bước):**
   - Timeline tương tác theo cuộn trang:
     1. *01. Discovery & Audit* — Phân tích kênh, offer và điểm nghẽn hiện tại.
     2. *02. Strategy & Scripting* — Xây dựng lộ trình nội dung & kịch bản giữ chân người xem.
     3. *03. Production & Packaging* — Dựng video short/long-form & thiết kế thumbnail tỷ lệ click cao.
     4. *04. Funnels & Scaling* — Tối ưu phễu chuyển đổi thành lịch hẹn & doanh thu.
7. **Testimonials Section (Khách hàng nói gì):**
   - Lưới hoặc hàng trượt ngang các đánh giá thực tế từ khách hàng (avatar, tên, chức vụ, công ty, quote, highlight metric, số sao đánh giá, tùy chọn xem video testimonial).
8. **FAQ Accordion Section:**
   - Danh sách câu hỏi thường gặp lấy từ bảng `faq_items` (đóng/mở mượt bằng Framer Motion `AnimatePresence`), giải đáp thắc mắc về quy trình, thời gian triển khai, chi phí, cam kết.
9. **Final CTA & Inline Booking/Contact Section:**
   - Khu vực chốt chuyển đổi cuối trang tích hợp trực tiếp form **Đặt lịch Discovery Call / Liên hệ** kèm các cam kết nhanh (*Phản hồi trong 24h*, *Tư vấn 1-1 không ràng buộc*).
10. **Footer:**
    - Điều hướng nhanh, thông tin liên hệ, mạng xã hội, liên kết trang Admin (hoặc ẩn tinh tế), bản quyền và đoạn **Results Disclaimer** theo phong cách agency chuyên nghiệp.

---

### 3.2. Quản lý & Hiển thị Case Studies (`/case-studies`, `/case-studies/[slug]`)

- **Trang danh sách (`/case-studies`):**
  - Hiển thị toàn bộ Case Studies ở trạng thái `PUBLISHED`.
  - Bộ lọc theo **Ngành hàng (Industry)**, **Dịch vụ liên quan (Service)** và thanh tìm kiếm theo từ khóa.
  - Phân trang (Pagination) rõ ràng.
- **Trang chi tiết (`/case-studies/[slug]`):**
  - Hero dự án với ảnh bìa / video showcase, tên khách hàng, thời lượng dự án, ngành hàng và danh sách dịch vụ đã triển khai.
  - Bảng KPI Results nổi bật (metrics grid).
  - Nội dung chuyên sâu 3 phần: **The Challenge (Bài toán)**, **The Solution (Giải pháp)**, **The Results (Kết quả)**.
  - Thư viện hình ảnh (Gallery) nếu có.
  - Khối Testimonial gắn liền với Case Study đó (nếu được liên kết qua `caseStudyId`).
  - CTA chuyển tiếp tới form đặt lịch kèm ngữ cảnh dịch vụ tương ứng.

---

### 3.3. Quản lý & Hiển thị Services (`/services`)

- Hiển thị đầy đủ tất cả dịch vụ đang `isPublished = true` theo thứ tự `displayOrder`.
- Trình bày chi tiết từng gói dịch vụ: mô tả đầy đủ, danh sách deliverables cụ thể, thời gian/giá tham khảo, liên kết tới các Case Studies áp dụng dịch vụ này.
- Nút **"Inquire About This Service"** dẫn tới `/contact?service=<serviceId>` và tự động chọn sẵn dịch vụ trong form.

---

### 3.4. Testimonials

- Hiển thị trên Landing Page (các bản ghi `isFeatured = true`) và liên kết chéo trên trang chi tiết Case Study tương ứng.
- Hỗ trợ hiển thị đánh giá dạng văn bản kèm **Highlight Metric** (ví dụ: *"+180% Qualified Calls"*) và **Rating (1–5 sao)**, cũng như link video testimonial nếu có.

---

### 3.5. Form Đặt lịch / Liên hệ (`/contact` & Section cuối Landing Page)

- Cho phép người dùng chuyển đổi giữa 2 chế độ tab:
  - **Đặt lịch Discovery Call (`DISCOVERY_CALL`):** Chọn ngày/giờ mong muốn (`preferredDate`), múi giờ (`timezone`), dịch vụ quan tâm, ngân sách dự kiến (`budgetRange`), link website/kênh social hiện tại và ghi chú mục tiêu.
  - **Liên hệ chung (`GENERAL_CONTACT`):** Họ tên, email, tên công ty/thương hiệu, dịch vụ quan tâm (tùy chọn), nội dung tin nhắn.
- **Validation phía Client & Server (Zod):**
  - Kiểm tra định dạng email, độ dài tin nhắn tối thiểu, ngày đặt lịch không được nằm trong quá khứ (với `DISCOVERY_CALL`).
- **Chống spam cơ bản:** Trường honeypot ẩn + giới hạn tần suất gửi request (in-memory/IP rate limit) trên route `POST /api/bookings`.
- **Trạng thái phản hồi:** Loading state khi gửi, hiển thị thông báo xác nhận thành công kèm mã yêu cầu, hoặc hiển thị lỗi chi tiết theo từng trường nếu dữ liệu không hợp lệ.

---

### 3.6. Trang Admin cơ bản (`/admin`)

Khu vực quản trị nội bộ được bảo vệ bằng cơ chế xác thực phiên đăng nhập (HTTP-only signed JWT cookie).

1. **Đăng nhập Admin (`/admin/login`):**
   - Form email + mật khẩu, kiểm tra hash mật khẩu bằng `bcryptjs`.
   - Middleware tự động chuyển hướng mọi truy cập chưa đăng nhập vào `/admin/*` về `/admin/login`.
   - Nút Đăng xuất (`/api/auth/logout`) xóa cookie phiên làm việc.
2. **Dashboard tổng quan (`/admin`):**
   - Các thẻ thống kê nhanh: Tổng số Case Studies (Published/Draft), Số lượng Services đang hoạt động, Tổng số Testimonials, Số lượng Booking/Inquiry mới (`NEW`) cần xử lý.
   - Bảng danh sách 5 yêu cầu đặt lịch/liên hệ gần nhất để xử lý nhanh.
3. **Quản lý Case Studies (`/admin/case-studies`):**
   - Xem bảng danh sách (tìm kiếm, lọc trạng thái `DRAFT` / `PUBLISHED` / `ARCHIVED`).
   - Thêm mới, chỉnh sửa chi tiết (bao gồm trình nhập động danh sách `metrics`, gắn nhiều `services`, chỉnh `slug`, chọn `isFeatured`, thay đổi `status`).
   - Xóa kèm hộp thoại xác nhận (Confirm Modal).
4. **Quản lý Services (`/admin/services`):**
   - Xem danh sách, thêm mới, chỉnh sửa (tiêu đề, slug, icon, mô tả, mảng deliverables động, giá tham khảo, thứ tự hiển thị `displayOrder`, bật/tắt `isFeatured` và `isPublished`), xóa dịch vụ.
5. **Quản lý Testimonials (`/admin/testimonials`):**
   - Xem danh sách, thêm mới, chỉnh sửa (tác giả, chức vụ, công ty, nội dung quote, rating 1–5, highlight metric, liên kết Case Study tùy chọn, bật/tắt hiển thị), xóa.
6. **Quản lý Bookings & Inquiries (`/admin/bookings`):**
   - Xem danh sách toàn bộ lịch hẹn & tin nhắn liên hệ, lọc theo `type` (`DISCOVERY_CALL` / `GENERAL_CONTACT`) và `status` (`NEW`, `CONTACTED`, `SCHEDULED`, `QUALIFIED`, `CLOSED_WON`, `CLOSED_LOST`, `SPAM`).
   - Xem chi tiết yêu cầu, cập nhật trạng thái xử lý, bổ sung ghi chú nội bộ (`adminNotes`), hoặc xóa bản ghi spam.
7. **Quản lý FAQs (`/admin/faqs`):**
   - Thêm/sửa/xóa và sắp xếp thứ tự các câu hỏi thường gặp hiển thị trên Landing Page.

---

## 4. Yêu cầu phi chức năng (Non-Functional Requirements)

| Nhóm | Yêu cầu cụ thể |
| :--- | :--- |
| **Hiệu năng (Performance)** | Sử dụng Next.js Server Components cho trang public; ảnh tối ưu bằng `next/image`; mục tiêu Lighthouse Performance >= 90 trên desktop. |
| **SEO & Metadata** | Dynamic `generateMetadata()` cho từng trang Case Study (`/case-studies/[slug]`), OpenGraph tags, semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`), `sitemap.ts` và `robots.ts`. |
| **Trải nghiệm & Accessibility** | Responsive hoàn chỉnh (Mobile 375px, Tablet 768px, Desktop 1280px+); hỗ trợ điều hướng bàn phím, contrast đạt chuẩn WCAG AA, tôn trọng `prefers-reduced-motion` cho Framer Motion. |
| **Bảo mật (Security)** | Mật khẩu Admin băm bằng `bcryptjs`; JWT lưu trong cookie `HttpOnly`, `SameSite=Lax`, `Secure` (production); validate mọi payload bằng Zod; Prisma ORM chống SQL Injection; kiểm tra quyền Admin trên toàn bộ mutating API endpoints (`POST`/`PUT`/`DELETE`, trừ `POST /api/bookings` và `POST /api/auth/login`). |
| **Khả năng kiểm thử (Testability)** | Unit & API integration test bằng **Vitest** (validation schemas, service layer, API route handlers); End-to-End test bằng **Playwright** cho luồng Landing Page, lọc Case Studies, gửi Form Booking và Admin Login + CRUD. |
| **Di động cơ sở dữ liệu** | Hỗ trợ chạy nhanh bằng **SQLite** ở môi trường local (không cần cài đặt phức tạp) và chuyển sang **PostgreSQL** ở môi trường staging/production qua cấu hình Prisma & biến môi trường. |

---

## 5. Phạm vi loại trừ trong phiên bản v1 (Out of Scope)

Các tính năng sau không nằm trong phạm vi v1 để đảm bảo tốc độ hoàn thiện cốt lõi và chất lượng code:
- Tích hợp thanh toán trực tuyến (Stripe/VNPay) hoặc cổng khách hàng (Client Portal).
- Đồng bộ hai chiều trực tiếp với Google Calendar / Calendly API (v1 lưu lịch hẹn vào DB và quản lý tại `/admin/bookings`, sẵn sàng mở rộng webhook ở v2).
- Hệ thống tải file lên S3/Cloudinary chuyên dụng (v1 sử dụng URL ảnh hợp lệ hoặc ảnh tĩnh trong `/public/images`, kiến trúc đã tách sẵn abstraction để tích hợp upload cloud ở v2).
- Đa ngôn ngữ (i18n) runtime phức tạp.

---

## 6. Tiêu chí nghiệm thu (Acceptance Criteria)

- [ ] Trang chủ hiển thị đầy đủ các section (Hero, Trust/Metrics, Services, Featured Case Studies, Process, Testimonials, FAQ, Booking/Contact CTA, Footer) lấy dữ liệu thật từ DB qua Prisma và có hiệu ứng Framer Motion mượt mà.
- [ ] Người dùng có thể duyệt danh sách Case Studies, lọc theo ngành/dịch vụ, và xem chi tiết từng Case Study.
- [ ] Người dùng có thể gửi form Đặt lịch Discovery Call hoặc Liên hệ chung; dữ liệu được validate và lưu vào bảng `booking_inquiries`.
- [ ] Admin đăng nhập thành công tại `/admin/login`, thực hiện đầy đủ CRUD cho Services, Case Studies, Testimonials, FAQs và cập nhật trạng thái Bookings; thay đổi phản ánh ngay lập tức trên trang public (sau revalidation).
- [ ] Bộ test **Vitest** và **Playwright** chạy thành công (pass 100%) trong môi trường local.
