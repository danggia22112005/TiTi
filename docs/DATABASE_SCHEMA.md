# Database Schema Design — TiTi Agency / Growth Studio

> **ORM:** Prisma ORM  
> **Database Engine:** PostgreSQL (Staging/Production) & SQLite (Local Development)  
> **Quy ước đặt tên:** Model dùng `PascalCase`, cột dùng `camelCase` trong Prisma (ánh xạ sang `snake_case` trên bảng vật lý bằng `@@map` / `@map`), khóa chính dạng `cuid()`.

---

## 1. Sơ đồ quan hệ thực thể (ERD)

```mermaid
erDiagram
    ADMIN_USERS {
        string id PK
        string email UK
        string name
        string password_hash
        string role
        datetime created_at
        datetime updated_at
    }

    SERVICES {
        string id PK
        string slug UK
        string title
        string short_description
        string description
        string icon
        string deliverables
        string starting_price
        string badge
        int display_order
        boolean is_featured
        boolean is_published
        datetime created_at
        datetime updated_at
    }

    CASE_STUDIES {
        string id PK
        string slug UK
        string title
        string client_name
        string client_logo_url
        string industry
        string summary
        string challenge
        string solution
        string results
        string metrics
        string cover_image_url
        string video_url
        string gallery_urls
        string project_duration
        string status
        boolean is_featured
        int display_order
        datetime published_at
        datetime created_at
        datetime updated_at
    }

    CASE_STUDY_SERVICES {
        string case_study_id PK,FK
        string service_id PK,FK
    }

    TESTIMONIALS {
        string id PK
        string author_name
        string author_role
        string company_name
        string avatar_url
        string quote
        string highlight_metric
        int rating
        string video_url
        string case_study_id FK
        boolean is_featured
        boolean is_published
        int display_order
        datetime created_at
        datetime updated_at
    }

    BOOKING_INQUIRIES {
        string id PK
        string type
        string full_name
        string email
        string phone
        string company_or_brand
        string website_or_social_url
        string service_interest_id FK
        string budget_range
        datetime preferred_date
        string timezone
        string message
        string status
        string admin_notes
        string source
        datetime created_at
        datetime updated_at
    }

    FAQ_ITEMS {
        string id PK
        string question
        string answer
        string category
        int display_order
        boolean is_published
        datetime created_at
        datetime updated_at
    }

    CASE_STUDIES ||--o{ CASE_STUDY_SERVICES : "applies"
    SERVICES ||--o{ CASE_STUDY_SERVICES : "used_in"
    CASE_STUDIES ||--o{ TESTIMONIALS : "has"
    SERVICES ||--o{ BOOKING_INQUIRIES : "requested_in"
```

---

## 2. Lưu ý tương thích PostgreSQL & SQLite

Để dự án có thể chạy **ngay lập tức trên SQLite ở máy local** và triển khai mượt mà trên **PostgreSQL ở production** chỉ bằng cách đổi `provider` và `DATABASE_URL`:
- **Enum fields** (`role`, `status`, `type`, `budgetRange`, `category`): Lưu dạng `String` trong DB và kiểm soát nghiêm ngặt bằng `z.enum(...)` tại lớp Zod Validator & TypeScript union types.
- **Structured JSON arrays** (`deliverables`, `metrics`, `galleryUrls`): Lưu dưới dạng chuỗi JSON (`String`, default `"[]"`) và được parse/validate tự động trong `src/lib/services/*`.

---

## 3. Mô tả chi tiết từng bảng

### 3.1. Bảng `admin_users` (Model `AdminUser`)
Lưu trữ tài khoản quản trị viên truy cập khu vực `/admin`.

| Cột (DB) | Trường Prisma | Kiểu dữ liệu | Ràng buộc / Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `id` | `String` | PK, `@default(cuid())` | Định danh duy nhất của admin |
| `email` | `email` | `String` | `UNIQUE`, `NOT NULL` | Email đăng nhập (chuẩn hóa lowercase) |
| `name` | `name` | `String` | `NOT NULL` | Tên hiển thị của quản trị viên |
| `password_hash` | `passwordHash` | `String` | `NOT NULL` | Mật khẩu đã băm bằng `bcryptjs` (cost >= 10) |
| `role` | `role` | `String` | `DEFAULT "ADMIN"` | Vai trò: `SUPER_ADMIN` \| `ADMIN` \| `EDITOR` |
| `created_at` | `createdAt` | `DateTime` | `DEFAULT now()` | Thời điểm tạo tài khoản |
| `updated_at` | `updatedAt` | `DateTime` | `@updatedAt` | Thời điểm cập nhật gần nhất |

---

### 3.2. Bảng `services` (Model `Service`)
Lưu trữ các dịch vụ cốt lõi của Agency/Studio hiển thị trên Landing Page, trang `/services` và danh sách lựa chọn trong form đặt lịch.

| Cột (DB) | Trường Prisma | Kiểu dữ liệu | Ràng buộc / Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `id` | `String` | PK, `@default(cuid())` | Định danh duy nhất của dịch vụ |
| `slug` | `slug` | `String` | `UNIQUE`, `NOT NULL` | Đường dẫn thân thiện SEO (vd: `content-strategy-scripting`) |
| `title` | `title` | `String` | `NOT NULL` | Tên dịch vụ (vd: *Content Strategy & Scripting*) |
| `short_description` | `shortDescription` | `String` | `NOT NULL` | Mô tả ngắn 1–2 câu hiển thị trên card trang chủ |
| `description` | `description` | `String` | `NOT NULL` | Mô tả chi tiết hiển thị tại trang `/services` |
| `icon` | `icon` | `String` | `DEFAULT "Sparkles"` | Tên icon Lucide React (vd: `Video`, `TrendingUp`, `Layers`) |
| `deliverables` | `deliverables` | `String` | `DEFAULT "[]"` | JSON array các đầu mục bàn giao (`string[]`) |
| `starting_price` | `startingPrice` | `String?` | Nullable | Mức giá tham khảo (vd: `"$3,500/mo"` hoặc `"Custom Proposal"`) |
| `badge` | `badge` | `String?` | Nullable | Nhãn nổi bật trên card (vd: `"Most Popular"`, `"Core Offer"`) |
| `display_order` | `displayOrder` | `Int` | `DEFAULT 0` | Thứ tự sắp xếp tăng dần |
| `is_featured` | `isFeatured` | `Boolean` | `DEFAULT true` | Hiển thị trên Landing Page hay không |
| `is_published` | `isPublished` | `Boolean` | `DEFAULT true` | Trạng thái công khai |
| `created_at` | `createdAt` | `DateTime` | `DEFAULT now()` | Thời điểm tạo |
| `updated_at` | `updatedAt` | `DateTime` | `@updatedAt` | Thời điểm cập nhật |

**Index đề xuất:** `@@index([isPublished, isFeatured, displayOrder])`

---

### 3.3. Bảng `case_studies` (Model `CaseStudy`)
Lưu trữ các dự án tiêu biểu của studio kèm số liệu chứng thực tăng trưởng.

| Cột (DB) | Trường Prisma | Kiểu dữ liệu | Ràng buộc / Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `id` | `String` | PK, `@default(cuid())` | Định danh duy nhất của Case Study |
| `slug` | `slug` | `String` | `UNIQUE`, `NOT NULL` | Slug URL cho `/case-studies/[slug]` |
| `title` | `title` | `String` | `NOT NULL` | Tiêu đề dự án (vd: *Scaling AlphaTrade to $120K/mo via Organic Video*) |
| `client_name` | `clientName` | `String` | `NOT NULL` | Tên khách hàng / thương hiệu |
| `client_logo_url` | `clientLogoUrl` | `String?` | Nullable | URL logo khách hàng |
| `industry` | `industry` | `String` | `NOT NULL` | Lĩnh vực / ngành hàng (vd: `Trading Education`, `FinTech`, `SaaS`) |
| `summary` | `summary` | `String` | `NOT NULL` | Tóm tắt ngắn hiển thị trên card danh sách |
| `challenge` | `challenge` | `String` | `NOT NULL` | Bài toán & bối cảnh ban đầu của khách hàng |
| `solution` | `solution` | `String` | `NOT NULL` | Chiến lược & quy trình triển khai của studio |
| `results` | `results` | `String` | `NOT NULL` | Phân tích kết quả đạt được |
| `metrics` | `metrics` | `String` | `DEFAULT "[]"` | JSON array KPI: `Array<{ label: string, value: string, delta?: string }>` |
| `cover_image_url` | `coverImageUrl` | `String` | `NOT NULL` | Ảnh đại diện chính của dự án |
| `video_url` | `videoUrl` | `String?` | Nullable | Link video showcase / YouTube / Loom embed (tùy chọn) |
| `gallery_urls` | `galleryUrls` | `String` | `DEFAULT "[]"` | JSON array danh sách URL ảnh bổ sung (`string[]`) |
| `project_duration` | `projectDuration` | `String?` | Nullable | Thời gian triển khai (vd: `"90 Days"`, `"6 Months"`) |
| `status` | `status` | `String` | `DEFAULT "DRAFT"` | Trạng thái: `DRAFT` \| `PUBLISHED` \| `ARCHIVED` |
| `is_featured` | `isFeatured` | `Boolean` | `DEFAULT false` | Đánh dấu hiển thị trên Landing Page |
| `display_order` | `displayOrder` | `Int` | `DEFAULT 0` | Thứ tự sắp xếp ưu tiên |
| `published_at` | `publishedAt` | `DateTime?` | Nullable | Thời điểm xuất bản chính thức |
| `created_at` | `createdAt` | `DateTime` | `DEFAULT now()` | Thời điểm tạo |
| `updated_at` | `updatedAt` | `DateTime` | `@updatedAt` | Thời điểm cập nhật |

**Index đề xuất:** `@@index([status, isFeatured, displayOrder])`, `@@index([industry])`

---

### 3.4. Bảng trung gian `case_study_services` (Model `CaseStudyService`)
Liên kết nhiều-nhiều (N:N) giữa `CaseStudy` và `Service` (một dự án có thể sử dụng nhiều dịch vụ như *Content Strategy* + *Video Editing* + *Conversion Funnels*).

| Cột (DB) | Trường Prisma | Kiểu dữ liệu | Ràng buộc / Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `case_study_id` | `caseStudyId` | `String` | PK, FK → `case_studies.id` (`ON DELETE CASCADE`) | Khóa ngoại tới Case Study |
| `service_id` | `serviceId` | `String` | PK, FK → `services.id` (`ON DELETE CASCADE`) | Khóa ngoại tới Service |

**Composite Primary Key:** `@@id([caseStudyId, serviceId])`

---

### 3.5. Bảng `testimonials` (Model `Testimonial`)
Lưu trữ đánh giá của khách hàng, có thể gắn tùy chọn với một Case Study cụ thể.

| Cột (DB) | Trường Prisma | Kiểu dữ liệu | Ràng buộc / Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `id` | `String` | PK, `@default(cuid())` | Định danh duy nhất |
| `author_name` | `authorName` | `String` | `NOT NULL` | Tên người đánh giá |
| `author_role` | `authorRole` | `String` | `NOT NULL` | Chức danh (vd: *Founder & Head Coach*) |
| `company_name` | `companyName` | `String` | `NOT NULL` | Tên công ty / thương hiệu |
| `avatar_url` | `avatarUrl` | `String?` | Nullable | Ảnh đại diện tác giả |
| `quote` | `quote` | `String` | `NOT NULL` | Nội dung lời chứng thực |
| `highlight_metric` | `highlightMetric` | `String?` | Nullable | Con số nổi bật (vd: *"+310% Qualified Calls in 60 Days"*) |
| `rating` | `rating` | `Int` | `DEFAULT 5` | Điểm đánh giá từ 1 đến 5 |
| `video_url` | `videoUrl` | `String?` | Nullable | URL video testimonial (tùy chọn) |
| `case_study_id` | `caseStudyId` | `String?` | FK → `case_studies.id` (`ON DELETE SET NULL`) | Liên kết tới Case Study tương ứng (nếu có) |
| `is_featured` | `isFeatured` | `Boolean` | `DEFAULT false` | Hiển thị trên Landing Page |
| `is_published` | `isPublished` | `Boolean` | `DEFAULT true` | Trạng thái công khai |
| `display_order` | `displayOrder` | `Int` | `DEFAULT 0` | Thứ tự sắp xếp |
| `created_at` | `createdAt` | `DateTime` | `DEFAULT now()` | Thời điểm tạo |
| `updated_at` | `updatedAt` | `DateTime` | `@updatedAt` | Thời điểm cập nhật |

**Index đề xuất:** `@@index([isPublished, isFeatured, displayOrder])`, `@@index([caseStudyId])`

---

### 3.6. Bảng `booking_inquiries` (Model `BookingInquiry`)
Lưu trữ toàn bộ yêu cầu **Đặt lịch Discovery Call** và **Liên hệ chung** từ khách truy cập.

| Cột (DB) | Trường Prisma | Kiểu dữ liệu | Ràng buộc / Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `id` | `String` | PK, `@default(cuid())` | Mã định danh lịch hẹn / liên hệ |
| `type` | `type` | `String` | `DEFAULT "DISCOVERY_CALL"` | Loại yêu cầu: `DISCOVERY_CALL` \| `GENERAL_CONTACT` |
| `full_name` | `fullName` | `String` | `NOT NULL` | Họ và tên khách hàng |
| `email` | `email` | `String` | `NOT NULL` | Email liên hệ |
| `phone` | `phone` | `String?` | Nullable | Số điện thoại / WhatsApp / Telegram |
| `company_or_brand` | `companyOrBrand` | `String?` | Nullable | Tên công ty hoặc thương hiệu cá nhân |
| `website_or_social_url` | `websiteOrSocialUrl` | `String?` | Nullable | Link website, YouTube, Instagram hoặc TikTok |
| `service_interest_id` | `serviceInterestId` | `String?` | FK → `services.id` (`ON DELETE SET NULL`) | Dịch vụ khách hàng đang quan tâm |
| `budget_range` | `budgetRange` | `String?` | Nullable | Ngân sách dự kiến: `UNDER_3K` \| `3K_5K` \| `5K_10K` \| `10K_PLUS` |
| `preferred_date` | `preferredDate` | `DateTime?` | Nullable | Ngày & giờ mong muốn gọi Discovery Call (UTC ISO-8601) |
| `timezone` | `timezone` | `String?` | Nullable | Múi giờ khách hàng (vd: `Asia/Ho_Chi_Minh`, `America/New_York`) |
| `message` | `message` | `String` | `NOT NULL` | Nội dung mô tả mục tiêu / yêu cầu chi tiết |
| `status` | `status` | `String` | `DEFAULT "NEW"` | Trạng thái xử lý CRM: `NEW` \| `CONTACTED` \| `SCHEDULED` \| `QUALIFIED` \| `CLOSED_WON` \| `CLOSED_LOST` \| `SPAM` |
| `admin_notes` | `adminNotes` | `String?` | Nullable | Ghi chú nội bộ của đội ngũ Admin |
| `source` | `source` | `String` | `DEFAULT "WEBSITE_FORM"` | Nguồn phát sinh (vd: `LANDING_CTA`, `CONTACT_PAGE`, `CASE_STUDY_PAGE`) |
| `created_at` | `createdAt` | `DateTime` | `DEFAULT now()` | Thời điểm khách gửi yêu cầu |
| `updated_at` | `updatedAt` | `DateTime` | `@updatedAt` | Thời điểm cập nhật gần nhất |

**Index đề xuất:** `@@index([status, createdAt])`, `@@index([type])`, `@@index([email])`

---

### 3.7. Bảng `faq_items` (Model `FaqItem`)
Lưu trữ danh sách câu hỏi thường gặp hiển thị dạng Accordion trên Landing Page và quản lý được trong Admin.

| Cột (DB) | Trường Prisma | Kiểu dữ liệu | Ràng buộc / Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `id` | `String` | PK, `@default(cuid())` | Định danh duy nhất |
| `question` | `question` | `String` | `NOT NULL` | Nội dung câu hỏi |
| `answer` | `answer` | `String` | `NOT NULL` | Nội dung câu trả lời |
| `category` | `category` | `String` | `DEFAULT "GENERAL"` | Nhóm câu hỏi: `GENERAL` \| `PROCESS` \| `PRICING` \| `RESULTS` |
| `display_order` | `displayOrder` | `Int` | `DEFAULT 0` | Thứ tự sắp xếp |
| `is_published` | `isPublished` | `Boolean` | `DEFAULT true` | Trạng thái hiển thị |
| `created_at` | `createdAt` | `DateTime` | `DEFAULT now()` | Thời điểm tạo |
| `updated_at` | `updatedAt` | `DateTime` | `@updatedAt` | Thời điểm cập nhật |

**Index đề xuất:** `@@index([isPublished, displayOrder])`
