# System Architecture & UI/UX Design — TiTi Agency / Growth Studio

> **Phiên bản:** 1.0  
> **Tech Stack:** Next.js (App Router), TypeScript (strict), Tailwind CSS, Framer Motion, Prisma ORM, PostgreSQL / SQLite, Zod, Vitest, Playwright

---

## 1. Kiến trúc tổng thể (High-Level Architecture)

Hệ thống được thiết kế theo mô hình **Modular Full-stack Monolith** trên nền **Next.js App Router**, kết hợp ưu điểm render phía server (**React Server Components**) cho SEO/tốc độ ở khu vực Public và giao diện tương tác mượt mà (**Client Components + Route Handlers**) cho hiệu ứng Framer Motion, form đặt lịch và khu vực Admin CMS.

```mermaid
flowchart TD
    Client["Trình duyệt người dùng / Admin"] --> MW["Next.js Middleware (Auth Guard cho /admin)"]
    MW --> PublicPages["Public Pages (RSC + Framer Motion)"]
    MW --> AdminPages["Admin CMS Pages (/admin/*)"]
    Client --> ApiRoutes["Next.js Route Handlers (/api/*)"]

    PublicPages --> ServiceLayer["Domain Service Layer (src/lib/services)"]
    ApiRoutes --> Validation["Zod Validation & Auth Guard"]
    Validation --> ServiceLayer
    AdminPages --> ApiRoutes

    ServiceLayer --> Prisma["Prisma ORM Client (Singleton)"]
    Prisma --> DB[("PostgreSQL (Prod) / SQLite (Local)")]
```

### Nguyên tắc kiến trúc cốt lõi
1. **Separation of Concerns:**
   - `app/api/**` chỉ làm nhiệm vụ nhận HTTP request, xác thực phiên (nếu cần), validate input bằng Zod, gọi `lib/services/*`, và trả JSON response chuẩn hóa.
   - `lib/services/*` chứa toàn bộ business logic và truy vấn Prisma, giúp tái sử dụng trực tiếp trong cả Server Components lẫn API Route Handlers, đồng thời dễ dàng viết Unit Test bằng Vitest.
2. **Type-Safety End-to-End:**
   - Schema Prisma sinh kiểu TypeScript chuẩn xác; Zod schema định nghĩa hợp đồng dữ liệu (DTO) chia sẻ chung giữa Client Form và Server API.
3. **Cache & Revalidation thông minh:**
   - Trang public sử dụng `revalidatePath` sau mỗi thao tác `POST` / `PUT` / `DELETE` từ Admin để dữ liệu mới hiển thị gần như tức thời mà vẫn giữ hiệu năng cao.
4. **Database Portability (SQLite Local ↔ PostgreSQL Prod):**
   - Các trường enum và mảng đơn giản (như `deliverables`, `metrics`, `galleryUrls`) được chuẩn hóa lưu dưới dạng chuỗi JSON có kiểm soát chặt bằng Zod helper (`serializeJson` / `parseJson`), đảm bảo chạy đồng nhất 100% giữa SQLite (local) và PostgreSQL (production).

---

## 2. Cấu trúc thư mục (Directory Structure)

```text
d:/TiTi/
├── docs/                                # Tài liệu kỹ thuật & đặc tả sản phẩm
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   └── API_SPEC.md
├── prisma/
│   ├── schema.prisma                    # Định nghĩa Prisma models (SQLite local / PostgreSQL prod)
│   ├── migrations/                      # Lịch sử migration
│   └── seed.ts                          # Dữ liệu mẫu (Admin account, Services, Case Studies, Testimonials, FAQs)
├── public/
│   └── images/                          # Ảnh tĩnh / placeholder assets
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Root layout (Fonts, Metadata, Dark theme base)
│   │   ├── globals.css                  # Tailwind CSS + Design tokens (CSS variables)
│   │   ├── (public)/                    # Route Group cho khu vực khách truy cập
│   │   │   ├── layout.tsx               # Navbar + Footer chung
│   │   │   ├── page.tsx                 # Landing Page (10 sections)
│   │   │   ├── services/
│   │   │   │   └── page.tsx             # Danh sách chi tiết Services
│   │   │   ├── case-studies/
│   │   │   │   ├── page.tsx             # Danh sách Case Studies + Filter/Search
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx         # Chi tiết 1 Case Study
│   │   │   └── contact/
│   │   │       └── page.tsx             # Trang Đặt lịch Discovery Call & Liên hệ
│   │   ├── admin/                       # Khu vực quản trị (được bảo vệ bởi middleware)
│   │   │   ├── login/
│   │   │   │   └── page.tsx             # Trang đăng nhập Admin
│   │   │   ├── layout.tsx               # Admin Sidebar + Topbar layout
│   │   │   ├── page.tsx                 # Admin Dashboard (KPIs + Recent Bookings)
│   │   │   ├── case-studies/
│   │   │   │   └── page.tsx             # CRUD Case Studies
│   │   │   ├── services/
│   │   │   │   └── page.tsx             # CRUD Services
│   │   │   ├── testimonials/
│   │   │   │   └── page.tsx             # CRUD Testimonials
│   │   │   ├── bookings/
│   │   │   │   └── page.tsx             # Quản lý Booking & Contact Inquiries
│   │   │   └── faqs/
│   │   │       └── page.tsx             # CRUD FAQs
│   │   └── api/                         # RESTful Route Handlers
│   │       ├── auth/
│   │       │   ├── login/route.ts
│   │       │   ├── logout/route.ts
│   │       │   └── me/route.ts
│   │       ├── services/
│   │       │   ├── route.ts             # GET, POST
│   │       │   └── [id]/route.ts        # GET, PUT, DELETE
│   │       ├── case-studies/
│   │       │   ├── route.ts             # GET, POST
│   │       │   └── [id]/route.ts        # GET, PUT, DELETE
│   │       ├── testimonials/
│   │       │   ├── route.ts             # GET, POST
│   │       │   └── [id]/route.ts        # GET, PUT, DELETE
│   │       ├── bookings/
│   │       │   ├── route.ts             # GET (admin), POST (public)
│   │       │   └── [id]/route.ts        # GET, PUT, DELETE (admin)
│   │       ├── faqs/
│   │       │   ├── route.ts             # GET, POST
│   │       │   └── [id]/route.ts        # PUT, DELETE
│   │       └── admin/
│   │           └── stats/route.ts       # GET dashboard aggregates
│   ├── components/
│   │   ├── ui/                          # Primitive UI components (Button, Input, Modal, Badge, Card, Toast)
│   │   ├── layout/                      # Navbar, Footer, MobileDrawer, AdminSidebar
│   │   ├── motion/                      # Framer Motion wrappers (FadeIn, StaggerContainer, Marquee, Counter)
│   │   ├── sections/                    # Các section Landing Page (Hero, TrustBar, ServicesGrid, CaseStudiesGrid, ProcessTimeline, TestimonialsSection, FaqAccordion, BookingCta)
│   │   ├── forms/                       # BookingContactForm, AdminLoginForm
│   │   └── admin/                       # DataTable, CaseStudyFormModal, ServiceFormModal, TestimonialFormModal, BookingDetailDrawer
│   ├── lib/
│   │   ├── prisma.ts                    # PrismaClient singleton (tránh leak connection khi HMR)
│   │   ├── auth.ts                      # JWT sign/verify (jose), password hash/verify (bcryptjs), session helpers
│   │   ├── api-response.ts              # Helper trả response chuẩn { data, meta } và error { error }
│   │   ├── rate-limit.ts                # In-memory sliding window rate limiter cho public forms
│   │   ├── validators/                  # Zod schemas cho từng domain (service, case-study, testimonial, booking, faq, auth)
│   │   └── services/                    # Business logic & Prisma queries cho từng domain
│   ├── types/
│   │   └── index.ts                     # Shared TypeScript interfaces & DTO types
│   └── middleware.ts                    # Bảo vệ route /admin/* (trừ /admin/login)
├── tests/
│   ├── unit/                            # Vitest unit tests (validators, auth helpers, JSON serializers)
│   ├── integration/                     # Vitest API route handler & service tests (với test DB)
│   └── e2e/                             # Playwright specs (landing, case-studies, booking, admin-crud)
├── playwright.config.ts
├── vitest.config.ts
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 3. Luồng dữ liệu (Data Flows)

### 3.1. Luồng đọc dữ liệu trang Public (Server-Side Rendering)
```mermaid
sequenceDiagram
    participant U as Visitor Browser
    participant RSC as Next.js Server Component
    participant SVC as Domain Service (lib/services)
    participant DB as Prisma + Database

    U->>RSC: GET / (hoặc /case-studies/[slug])
    RSC->>SVC: getFeaturedServices(), getFeaturedCaseStudies(), getFeaturedTestimonials(), getPublishedFaqs()
    SVC->>DB: Prisma parallel queries (Promise.all)
    DB-->>SVC: Raw rows
    SVC-->>RSC: Parsed & typed DTOs
    RSC-->>U: Rendered HTML + Hydrated Framer Motion Islands
```

### 3.2. Luồng Đặt lịch Discovery Call / Liên hệ (Public Mutation)
```mermaid
sequenceDiagram
    participant U as Visitor
    participant Form as BookingContactForm (Client)
    participant API as POST /api/bookings
    participant RL as Rate Limiter & Honeypot
    participant ZOD as Zod Validator
    participant DB as Prisma (booking_inquiries)

    U->>Form: Điền thông tin & bấm Submit
    Form->>Form: Client-side validation
    Form->>API: POST /api/bookings (JSON payload)
    API->>RL: Kiểm tra IP rate-limit & honeypot field
    alt Vượt giới hạn / Spam
        RL-->>API: Reject 429 / 400
        API-->>Form: Error message
    else Hợp lệ
        API->>ZOD: safeParse(body)
        ZOD-->>API: Parsed DTO
        API->>DB: prisma.bookingInquiry.create(...)
        DB-->>API: Created Booking record
        API-->>Form: 201 Created { data: { id, status } }
        Form-->>U: Hiển thị trạng thái thành công & mã lịch hẹn
    end
```

### 3.3. Luồng Xác thực & CRUD tại Admin CMS
```mermaid
sequenceDiagram
    participant A as Admin Browser
    participant MW as Next.js Middleware
    participant AUTH as POST /api/auth/login
    participant API as Admin CRUD API (/api/case-studies)
    participant DB as Prisma + Database

    A->>AUTH: POST email + password
    AUTH->>DB: Tìm AdminUser & bcrypt.compare()
    AUTH-->>A: Set-Cookie: admin_session (HttpOnly JWT) + 200 OK

    A->>MW: Điều hướng /admin/case-studies
    MW->>MW: Verify JWT cookie bằng jose
    MW-->>A: Cho phép truy cập trang Admin

    A->>API: POST/PUT/DELETE kèm cookie admin_session
    API->>API: requireAdmin() + Zod validate
    API->>DB: Thực thi CRUD trong Prisma
    API->>API: revalidatePath("/") & revalidatePath("/case-studies")
    API-->>A: 200/201 JSON response
    A-->>A: Cập nhật UI & hiển thị Toast thành công
```

---

## 4. Thiết kế UI/UX & Design System (Lấy cảm hứng từ DigiTrade Studios)

### 4.1. Định hướng thẩm mỹ (Visual Direction)
Phong cách **Dark Editorial / High-Contrast Growth Studio**:
- **Nền tối sâu (Obsidian Dark):** Tạo cảm giác cao cấp, hiện đại, làm nổi bật hình ảnh Case Studies, thumbnail video và các con số KPI tăng trưởng.
- **Điểm nhấn phát sáng có kiểm soát (Electric Accent Glow):** Sử dụng màu nhấn xanh ngọc / xanh dương điện (Emerald/Electric Indigo) hoặc cam hổ phách tinh tế cho CTA chính, đường viền focus và chỉ số tăng trưởng (`+240%`).
- **Bề mặt kính mờ & viền mảnh (Subtle Borders & Glassmorphism):** Các card sử dụng nền bán trong suốt (`rgba(255,255,255,0.03)`), viền `1px solid rgba(255,255,255,0.08)` và hiệu ứng hover nâng nhẹ kèm ánh sáng viền.

### 4.2. Hệ màu (Color Palette Tokens)

| Token | Giá trị đề xuất | Vai trò sử dụng |
| :--- | :--- | :--- |
| `--bg-primary` | `#09090B` (Zinc 950) | Nền chính toàn trang public |
| `--bg-surface` | `#111114` | Nền card, panel, section xen kẽ |
| `--bg-elevated` | `#18181B` (Zinc 900) | Modal, dropdown, admin sidebar |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Viền card, đường phân tách section |
| `--border-hover` | `rgba(255, 255, 255, 0.18)` | Viền tương tác khi hover |
| `--text-primary` | `#FAFAFA` | Tiêu đề chính, nội dung trọng tâm |
| `--text-secondary` | `#A1A1AA` (Zinc 400) | Mô tả phụ, metadata |
| `--accent-primary` | `#10B981` (Emerald 500) hoặc `#3B82F6` (Blue 500) | CTA chính, highlight ROI/growth metrics |
| `--accent-glow` | `rgba(16, 185, 129, 0.18)` | Ambient radial gradient sau Hero / CTA |
| `--status-success` | `#22C55E` | Trạng thái Published, Closed Won, KPI tăng |
| `--status-warning` | `#F59E0B` | Trạng thái Draft, Contacted, Scheduled |
| `--status-danger` | `#EF4444` | Trạng thái lỗi validation, xóa bản ghi, Spam |

### 4.3. Hệ chữ (Typography)
- **Display / Headings:** `Plus Jakarta Sans` hoặc `Space Grotesk` (weight 600–700, letter-spacing chặt `-0.03em` cho Hero H1 kích thước `48px–72px`).
- **Body / UI:** `Inter` (weight 400–500, line-height `1.6`, tối ưu khả năng đọc dài trên cả public và bảng dữ liệu Admin).
- **Monospace / Metrics & Labels:** `JetBrains Mono` cho số liệu KPI (`+240%`, `01 / 04`), eyebrow badges viết hoa (`CASE STUDIES`, `OUR PROCESS`).

### 4.4. Quy ước chuyển động (Framer Motion Guidelines)
- **Viewport Reveals:** Section xuất hiện mượt với `opacity: 0 → 1`, `y: 24 → 0`, `duration: 0.5s`, easing `[0.22, 1, 0.36, 1]` (`viewport={{ once: true, amount: 0.2 }}`).
- **Staggered Grids:** Các card trong Services & Case Studies xuất hiện lệch nhịp `0.08s`.
- **Interactive Micro-motions:**
  - Nút CTA hover dịch chuyển icon mũi tên nhẹ (`x: 4px`).
  - Accordion FAQ đóng/mở bằng `AnimatePresence` + `height: auto`.
  - Marquee logo khách hàng mượt mà, tạm dừng khi hover.
- **Accessibility:** Bọc ứng dụng trong `<MotionConfig reducedMotion="user">` để tự động tắt chuyển động nặng khi người dùng bật Reduce Motion trên hệ điều hành.

### 4.5. Thiết kế UX cho Admin CMS (`/admin`)
- **Bố cục:** Sidebar cố định bên trái (collapsible trên mobile) + Main Workspace rộng rãi, ưu tiên mật độ thông tin rõ ràng.
- **Pattern nhất quán cho mọi trang CRUD:**
  - Thanh công cụ phía trên: Tiêu đề + Bộ lọc + Ô tìm kiếm + Nút `+ Thêm mới`.
  - Bảng dữ liệu có badge trạng thái phân màu trực quan, thao tác nhanh (Sửa / Bật-tắt Published / Xóa).
  - Form tạo/sửa đặt trong Slide-over Drawer hoặc Modal lớn có thanh cuộn nội bộ, validation lỗi ngay dưới từng ô nhập.
  - Phản hồi hành động bằng Toast notification và Confirm Dialog trước khi xóa.
