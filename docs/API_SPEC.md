# API Specification — TiTi Agency / Growth Studio

> **Base URL (Local):** `http://localhost:3000/api`  
> **Format:** JSON (`Content-Type: application/json`)  
> **Xác thực Admin:** Signed JWT lưu trong HTTP-only Cookie tên `admin_session`

---

## 1. Quy ước chung (Conventions)

### 1.1. Cấu trúc Response chuẩn
- **Thành công (Single resource):**
```json
{
  "data": { ... }
}
```
- **Thành công (Collection có phân trang):**
```json
{
  "data": [ ... ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 24,
    "totalPages": 3
  }
}
```
- **Lỗi (Error response):**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request payload",
    "details": {
      "email": ["Email không hợp lệ"]
    }
  }
}
```

### 1.2. Mã trạng thái HTTP
| Status | Mã lỗi phổ biến | Ý nghĩa |
| :--- | :--- | :--- |
| `200 OK` | — | Truy vấn, cập nhật hoặc xóa thành công |
| `201 Created` | — | Tạo mới bản ghi thành công |
| `400 Bad Request` | `VALIDATION_ERROR` | Dữ liệu đầu vào không hợp lệ (Zod) |
| `401 Unauthorized` | `UNAUTHORIZED` | Chưa đăng nhập hoặc cookie `admin_session` hết hạn/không hợp lệ |
| `404 Not Found` | `NOT_FOUND` | Không tìm thấy tài nguyên theo `id` hoặc `slug` |
| `409 Conflict` | `CONFLICT` | Trùng khóa duy nhất (vd: `slug` hoặc `email` đã tồn tại) |
| `429 Too Many Requests` | `RATE_LIMITED` | Vượt quá giới hạn gửi form đặt lịch/liên hệ |
| `500 Internal Server Error` | `INTERNAL_ERROR` | Lỗi hệ thống không mong muốn |

---

## 2. Danh sách API Endpoints tổng quan

| Nhóm | Method | Endpoint | Quyền | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/login` | Public | Đăng nhập Admin, cấp cookie `admin_session` |
| **Auth** | `POST` | `/api/auth/logout` | Admin | Đăng xuất, xóa cookie `admin_session` |
| **Auth** | `GET` | `/api/auth/me` | Admin | Lấy thông tin phiên Admin hiện tại |
| **Services** | `GET` | `/api/services` | Public / Admin | Lấy danh sách dịch vụ |
| **Services** | `GET` | `/api/services/[id]` | Public / Admin | Lấy chi tiết dịch vụ theo `id` hoặc `slug` |
| **Services** | `POST` | `/api/services` | Admin | Tạo dịch vụ mới |
| **Services** | `PUT` | `/api/services/[id]` | Admin | Cập nhật dịch vụ |
| **Services** | `DELETE` | `/api/services/[id]` | Admin | Xóa dịch vụ |
| **Case Studies** | `GET` | `/api/case-studies` | Public / Admin | Lấy danh sách Case Studies (lọc, tìm kiếm, phân trang) |
| **Case Studies** | `GET` | `/api/case-studies/[id]` | Public / Admin | Lấy chi tiết Case Study theo `id` hoặc `slug` |
| **Case Studies** | `POST` | `/api/case-studies` | Admin | Tạo Case Study mới (gắn kèm `serviceIds`) |
| **Case Studies** | `PUT` | `/api/case-studies/[id]` | Admin | Cập nhật Case Study |
| **Case Studies** | `DELETE` | `/api/case-studies/[id]` | Admin | Xóa Case Study |
| **Testimonials** | `GET` | `/api/testimonials` | Public / Admin | Lấy danh sách đánh giá khách hàng |
| **Testimonials** | `GET` | `/api/testimonials/[id]` | Public / Admin | Lấy chi tiết 1 đánh giá |
| **Testimonials** | `POST` | `/api/testimonials` | Admin | Tạo đánh giá mới |
| **Testimonials** | `PUT` | `/api/testimonials/[id]` | Admin | Cập nhật đánh giá |
| **Testimonials** | `DELETE` | `/api/testimonials/[id]` | Admin | Xóa đánh giá |
| **Bookings** | `POST` | `/api/bookings` | Public | Gửi form Đặt lịch Discovery Call / Liên hệ |
| **Bookings** | `GET` | `/api/bookings` | Admin | Danh sách yêu cầu đặt lịch/liên hệ (lọc, phân trang) |
| **Bookings** | `GET` | `/api/bookings/[id]` | Admin | Xem chi tiết 1 yêu cầu |
| **Bookings** | `PUT` | `/api/bookings/[id]` | Admin | Cập nhật trạng thái CRM & ghi chú nội bộ |
| **Bookings** | `DELETE` | `/api/bookings/[id]` | Admin | Xóa yêu cầu đặt lịch/liên hệ |
| **FAQs** | `GET` | `/api/faqs` | Public / Admin | Lấy danh sách FAQ |
| **FAQs** | `POST` | `/api/faqs` | Admin | Thêm FAQ mới |
| **FAQs** | `PUT` | `/api/faqs/[id]` | Admin | Cập nhật FAQ |
| **FAQs** | `DELETE` | `/api/faqs/[id]` | Admin | Xóa FAQ |
| **Admin Stats** | `GET` | `/api/admin/stats` | Admin | Thống kê tổng hợp cho Dashboard `/admin` |

---

## 3. Chi tiết từng nhóm Endpoint

### 3.1. Authentication (`/api/auth/*`)

#### `POST /api/auth/login`
**Request Body:**
```json
{
  "email": "admin@titistudio.com",
  "password": "StrongPassword123!"
}
```
**Response `200 OK`** (kèm header `Set-Cookie: admin_session=<jwt>; HttpOnly; Path=/; SameSite=Lax`):
```json
{
  "data": {
    "user": {
      "id": "clx9admin001",
      "email": "admin@titistudio.com",
      "name": "Studio Admin",
      "role": "SUPER_ADMIN"
    }
  }
}
```

#### `GET /api/auth/me`
**Response `200 OK`:**
```json
{
  "data": {
    "user": {
      "id": "clx9admin001",
      "email": "admin@titistudio.com",
      "name": "Studio Admin",
      "role": "SUPER_ADMIN"
    }
  }
}
```

#### `POST /api/auth/logout`
**Response `200 OK`** (xóa cookie `admin_session`):
```json
{
  "data": { "success": true }
}
```

---

### 3.2. Services (`/api/services`)

#### `GET /api/services`
**Query Params:**
- `featured` (`true` | `false`, optional)
- `includeUnpublished` (`true` | `false`, chỉ có hiệu lực khi đã đăng nhập Admin)

**Response `200 OK`:**
```json
{
  "data": [
    {
      "id": "clx9srv001",
      "slug": "content-strategy-scripting",
      "title": "Content Strategy & Scripting",
      "shortDescription": "Lộ trình nội dung và kịch bản giữ chân người xem giúp chuyển hóa lượt xem thành khách hàng.",
      "description": "Chúng tôi xây dựng hệ thống ý tưởng, hook mở đầu và kịch bản tối ưu cho YouTube, Reels và TikTok...",
      "icon": "FileText",
      "deliverables": [
        "Audit kênh & đối thủ hàng tháng",
        "16 kịch bản Short-form & 4 kịch bản Long-form",
        "Họp chiến lược 1-1 hàng tuần"
      ],
      "startingPrice": "$3,500/mo",
      "badge": "Core Offer",
      "displayOrder": 1,
      "isFeatured": true,
      "isPublished": true,
      "createdAt": "2026-12-01T08:00:00.000Z",
      "updatedAt": "2026-12-01T08:00:00.000Z"
    }
  ]
}
```

#### `POST /api/services` *(Admin)*
**Request Body:**
```json
{
  "title": "High-Retention Video Editing",
  "slug": "high-retention-video-editing",
  "shortDescription": "Dựng video nhịp độ cao kết hợp motion graphics cho kênh tăng trưởng.",
  "description": "Quy trình hậu kỳ chuẩn studio dành cho YouTube, Reels và TikTok với tỷ lệ xem hết video vượt trội.",
  "icon": "Video",
  "deliverables": [
    "Dựng 20 video short-form/tháng",
    "Dựng 4 video YouTube long-form/tháng",
    "Motion graphics & sound design tùy chỉnh"
  ],
  "startingPrice": "$4,000/mo",
  "badge": "Most Popular",
  "displayOrder": 2,
  "isFeatured": true,
  "isPublished": true
}
```
**Response `201 Created`:** Trả về object `Service` vừa tạo trong `{ "data": { ... } }`.

#### `PUT /api/services/[id]` *(Admin)*
**Request Body:** Giống `POST /api/services` (các trường có thể gửi partial update).  
**Response `200 OK`:** Trả về object `Service` sau cập nhật.

#### `DELETE /api/services/[id]` *(Admin)*
**Response `200 OK`:**
```json
{
  "data": { "id": "clx9srv001", "deleted": true }
}
```

---

### 3.3. Case Studies (`/api/case-studies`)

#### `GET /api/case-studies`
**Query Params:**
- `industry` (string, optional)
- `serviceId` (string, optional)
- `featured` (`true` | `false`, optional)
- `status` (`DRAFT` | `PUBLISHED` | `ARCHIVED`, mặc định Public chỉ trả `PUBLISHED`; Admin có thể xem mọi trạng thái)
- `search` (string, tìm theo `title`, `clientName`, `summary`)
- `page` (number, default `1`)
- `limit` (number, default `10`, max `50`)

**Response `200 OK`:**
```json
{
  "data": [
    {
      "id": "clx9cs001",
      "slug": "alphatrade-academy-organic-growth",
      "title": "Tăng trưởng doanh thu $120K/tháng từ hệ thống Organic Video cho AlphaTrade",
      "clientName": "AlphaTrade Academy",
      "clientLogoUrl": "/images/clients/alphatrade.svg",
      "industry": "Trading Education",
      "summary": "Xây dựng lại toàn bộ phễu nội dung YouTube & Reels giúp tăng 240% số lịch hẹn tư vấn đủ điều kiện.",
      "metrics": [
        { "label": "Monthly Revenue", "value": "$120K", "delta": "+240%" },
        { "label": "Organic Views (90d)", "value": "4.8M", "delta": "+410%" },
        { "label": "Avg. YouTube CTR", "value": "9.4%", "delta": "+3.8%" }
      ],
      "coverImageUrl": "/images/case-studies/alphatrade-cover.jpg",
      "projectDuration": "90 Days",
      "status": "PUBLISHED",
      "isFeatured": true,
      "displayOrder": 1,
      "services": [
        { "id": "clx9srv001", "slug": "content-strategy-scripting", "title": "Content Strategy & Scripting" }
      ],
      "publishedAt": "2026-11-15T10:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 6,
    "totalPages": 1
  }
}
```

#### `GET /api/case-studies/[id]`
Hỗ trợ truyền cả `id` lẫn `slug` (vd: `/api/case-studies/alphatrade-academy-organic-growth`).  
**Response `200 OK`:** Trả đầy đủ thông tin bao gồm `challenge`, `solution`, `results`, `galleryUrls`, `videoUrl`, `services[]` và `testimonials[]` gắn với dự án.

#### `POST /api/case-studies` *(Admin)*
**Request Body:**
```json
{
  "title": "Xây dựng cỗ máy Lead Generation cho FinPulse Coaching",
  "slug": "finpulse-coaching-lead-engine",
  "clientName": "FinPulse Coaching",
  "clientLogoUrl": "/images/clients/finpulse.svg",
  "industry": "FinTech",
  "summary": "Tối ưu phễu landing page kết hợp 30 video short-form mỗi tháng.",
  "challenge": "Kênh có lượt xem tốt nhưng tỷ lệ chuyển đổi sang Discovery Call dưới 0.4%.",
  "solution": "Thiết kế lại toàn bộ hook CTA, tạo VSL landing page và tối ưu thumbnail.",
  "results": "Đạt 85 lịch hẹn tư vấn chất lượng mỗi tháng sau 60 ngày triển khai.",
  "metrics": [
    { "label": "Qualified Calls / Mo", "value": "85", "delta": "+310%" },
    { "label": "Landing Conversion", "value": "6.2%", "delta": "+5.8%" }
  ],
  "coverImageUrl": "/images/case-studies/finpulse-cover.jpg",
  "videoUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "galleryUrls": [
    "/images/case-studies/finpulse-1.jpg",
    "/images/case-studies/finpulse-2.jpg"
  ],
  "projectDuration": "60 Days",
  "status": "PUBLISHED",
  "isFeatured": true,
  "displayOrder": 2,
  "serviceIds": ["clx9srv001", "clx9srv002"]
}
```
**Response `201 Created`:** Trả về đối tượng Case Study đầy đủ sau khi tạo.

#### `PUT /api/case-studies/[id]` *(Admin)*
**Request Body:** Tương tự `POST /api/case-studies` (nếu có truyền `serviceIds`, hệ thống sẽ đồng bộ lại bảng `case_study_services` trong một Prisma transaction).  
**Response `200 OK`:** Đối tượng Case Study sau cập nhật.

#### `DELETE /api/case-studies/[id]` *(Admin)*
**Response `200 OK`:**
```json
{
  "data": { "id": "clx9cs001", "deleted": true }
}
```

---

### 3.4. Testimonials (`/api/testimonials`)

#### `GET /api/testimonials`
**Query Params:** `featured` (`true` | `false`), `caseStudyId` (string), `includeUnpublished` (`true` — chỉ Admin).  
**Response `200 OK`:**
```json
{
  "data": [
    {
      "id": "clx9tst001",
      "authorName": "Marcus Vance",
      "authorRole": "Founder & Head Trading Coach",
      "companyName": "AlphaTrade Academy",
      "avatarUrl": "/images/avatars/marcus.jpg",
      "quote": "Chỉ sau 90 ngày đồng hành cùng studio, lịch Discovery Call của chúng tôi luôn kín chỗ và doanh thu tăng hơn gấp đôi mà không cần tăng ngân sách quảng cáo.",
      "highlightMetric": "+240% Monthly Revenue",
      "rating": 5,
      "videoUrl": null,
      "caseStudyId": "clx9cs001",
      "isFeatured": true,
      "isPublished": true,
      "displayOrder": 1
    }
  ]
}
```

#### `POST /api/testimonials` *(Admin)*
**Request Body:**
```json
{
  "authorName": "Elena Tran",
  "authorRole": "Co-Founder",
  "companyName": "FinPulse Coaching",
  "avatarUrl": "/images/avatars/elena.jpg",
  "quote": "Đội ngũ hiểu sâu cách làm nội dung giữ chân người xem và đặc biệt mạnh ở khâu chuyển đổi sang cuộc gọi bán hàng.",
  "highlightMetric": "85 Qualified Calls/mo",
  "rating": 5,
  "caseStudyId": "clx9cs002",
  "isFeatured": true,
  "isPublished": true,
  "displayOrder": 2
}
```
**Response `201 Created`:** Trả về bản ghi `Testimonial` vừa tạo.

#### `PUT /api/testimonials/[id]` *(Admin)* & `DELETE /api/testimonials/[id]` *(Admin)*
- `PUT` cập nhật các trường và trả `200 OK`.
- `DELETE` xóa bản ghi và trả `200 OK` `{ "data": { "id": "...", "deleted": true } }`.

---

### 3.5. Bookings & Contact Inquiries (`/api/bookings`)

#### `POST /api/bookings` *(Public — có Rate Limit & Honeypot)*
**Request Body (Mẫu Đặt lịch Discovery Call):**
```json
{
  "type": "DISCOVERY_CALL",
  "fullName": "Nguyễn Minh Quân",
  "email": "quan.nguyen@brand.vn",
  "phone": "+84901234567",
  "companyOrBrand": "Apex Trading Hub",
  "websiteOrSocialUrl": "https://youtube.com/@apextradinghub",
  "serviceInterestId": "clx9srv001",
  "budgetRange": "5K_10K",
  "preferredDate": "2026-12-20T09:00:00.000Z",
  "timezone": "Asia/Ho_Chi_Minh",
  "message": "Chúng tôi muốn xây dựng lại kênh YouTube và phễu chuyển đổi học viên trong quý 1.",
  "source": "LANDING_CTA",
  "websiteHp": ""
}
```
> *Ghi chú:* `websiteHp` là trường honeypot ẩn trên form. Nếu trường này có giá trị (bot tự điền), API từ chối xử lý.

**Response `201 Created`:**
```json
{
  "data": {
    "id": "clx9bk001",
    "type": "DISCOVERY_CALL",
    "status": "NEW",
    "createdAt": "2026-12-11T09:15:00.000Z"
  }
}
```

#### `GET /api/bookings` *(Admin)*
**Query Params:** `status`, `type`, `search` (theo tên/email/công ty), `page` (default `1`), `limit` (default `20`).  
**Response `200 OK`:** Danh sách `BookingInquiry` kèm thông tin rút gọn của `serviceInterest` và object `meta` phân trang.

#### `PUT /api/bookings/[id]` *(Admin)*
**Request Body:**
```json
{
  "status": "SCHEDULED",
  "preferredDate": "2026-12-21T10:00:00.000Z",
  "adminNotes": "Đã gửi link Google Meet qua email, khách ưu tiên gói Full Growth System."
}
```
**Response `200 OK`:** Bản ghi `BookingInquiry` sau khi cập nhật.

#### `DELETE /api/bookings/[id]` *(Admin)*
**Response `200 OK`:**
```json
{
  "data": { "id": "clx9bk001", "deleted": true }
}
```

---

### 3.6. FAQs (`/api/faqs`)

#### `GET /api/faqs`
**Query Params:** `category`, `includeUnpublished` (`true` — chỉ Admin).  
**Response `200 OK`:** Danh sách `FaqItem` sắp xếp theo `displayOrder ASC`.

#### `POST /api/faqs` *(Admin)*
**Request Body:**
```json
{
  "question": "Bao lâu sau khi bắt đầu thì chúng tôi thấy kết quả đầu tiên?",
  "answer": "Thông thường trong 14 ngày đầu chúng tôi hoàn tất chiến lược và lô nội dung đầu tiên; các chỉ số tăng trưởng lưu lượng và lịch hẹn rõ rệt thường xuất hiện sau 30–60 ngày triển khai đều đặn.",
  "category": "PROCESS",
  "displayOrder": 1,
  "isPublished": true
}
```
**Response `201 Created`:** Bản ghi `FaqItem` mới.

#### `PUT /api/faqs/[id]` *(Admin)* & `DELETE /api/faqs/[id]` *(Admin)*
- Cập nhật hoặc xóa FAQ, trả `200 OK`.

---

### 3.7. Admin Dashboard Stats (`/api/admin/stats`) *(Admin)*

#### `GET /api/admin/stats`
**Response `200 OK`:**
```json
{
  "data": {
    "counts": {
      "caseStudiesTotal": 8,
      "caseStudiesPublished": 6,
      "servicesPublished": 4,
      "testimonialsPublished": 6,
      "bookingsTotal": 29,
      "bookingsNew": 5,
      "bookingsScheduled": 7
    },
    "recentBookings": [
      {
        "id": "clx9bk001",
        "fullName": "Nguyễn Minh Quân",
        "email": "quan.nguyen@brand.vn",
        "type": "DISCOVERY_CALL",
        "status": "NEW",
        "createdAt": "2026-12-11T09:15:00.000Z"
      }
    ]
  }
}
```
