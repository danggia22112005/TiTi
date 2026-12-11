# TiTi Studio — Full-stack Agency & Growth Studio Platform

Nền tảng web Agency / Creative & Growth Studio hoàn chỉnh (Public Showcase + Booking Funnel + Admin CMS), lấy cảm hứng bố cục chuyển đổi cao từ [DigiTrade Studios](https://www.digitradestudios.com/).

## Tài liệu dự án (`/docs`)

- [Product Requirements Document (PRD)](./docs/PRD.md)
- [System Architecture & UI/UX Design](./docs/ARCHITECTURE.md)
- [Database Schema & ERD](./docs/DATABASE_SCHEMA.md)
- [REST API Specification](./docs/API_SPEC.md)
- [Test Cases Specification](./docs/TEST_CASES.md)
- [Email Setup & Deployment Guide](./docs/DEPLOYMENT.md)

---

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript (strict)
- **Styling & Animation:** Tailwind CSS + Framer Motion + Lucide Icons
- **Database & ORM:** Prisma ORM + SQLite (local) / PostgreSQL (production)
- **Validation & Security:** Zod, `jose` (HTTP-only JWT session), `bcryptjs`
- **Testing:** Vitest (Unit & API Integration Tests) + Playwright (End-to-End Tests)

---

## Yêu cầu hệ thống (Prerequisites)

- **Node.js:** `>= 20.x` (khuyến nghị LTS)
- **Package Manager:** `npm` (hoặc `pnpm`)
- **Database:**
  - Môi trường local: Dùng sẵn **SQLite** (không cần cài đặt thêm server DB).
  - Môi trường production / staging: **PostgreSQL 15+** (có thể chạy qua Docker hoặc managed DB như Neon/Supabase/RDS).

---

## Hướng dẫn cài đặt (Installation)

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Cấu hình biến môi trường
Sao chép file mẫu `.env.example` thành `.env`:
```bash
cp .env.example .env
```

Cấu hình gợi ý cho môi trường **Local (SQLite)**:
```env
# Database (SQLite local)
DATABASE_URL="file:./dev.db"

# Security & Admin Auth
JWT_SECRET="replace-with-a-long-random-64-char-secret-key"
ADMIN_SEED_EMAIL="admin@titistudio.com"
ADMIN_SEED_PASSWORD="AdminPassword123!"

# App URL
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

> **Chuyển sang PostgreSQL (Staging / Production):**  
> 1. Cập nhật `provider = "postgresql"` trong `prisma/schema.prisma`.  
> 2. Thay `DATABASE_URL` trong `.env` thành chuỗi kết nối PostgreSQL, ví dụ:  
>    `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/titi_studio?schema=public"`  
> 3. Chạy `npx prisma migrate deploy`.

### 3. Khởi tạo Database & Seed dữ liệu mẫu
```bash
# Tạo Prisma Client & chạy migration
npx prisma migrate dev --name init

# Nạp dữ liệu mẫu (Admin account, Services, Case Studies, Testimonials, FAQs)
npx prisma db seed
```

---

## Chạy dự án (Running the Application)

### Môi trường Development
```bash
npm run dev
```
Truy cập:
- **Public Website:** `http://localhost:3000`
- **Case Studies:** `http://localhost:3000/case-studies`
- **Services:** `http://localhost:3000/services`
- **Đặt lịch / Liên hệ:** `http://localhost:3000/contact`
- **Admin CMS:** `http://localhost:3000/admin/login`
  - Tài khoản seed mặc định: `admin@titistudio.com` / `AdminPassword123!`

### Build & chạy Production
```bash
npm run build
npm run start
```

### Công cụ quản lý DB trực quan (Prisma Studio)
```bash
npx prisma studio
```

---

## Chạy kiểm thử (Testing)

### 1. Unit & API Integration Tests (Vitest)
```bash
# Chạy toàn bộ test 1 lần
npm run test

# Chạy chế độ watch khi phát triển
npm run test:watch

# Xuất báo cáo coverage
npm run test:coverage
```

### 2. End-to-End Tests (Playwright)
Cài đặt trình duyệt Playwright lần đầu:
```bash
npx playwright install chromium
```

Chạy bộ test E2E (Landing page, lọc Case Studies, gửi Form đặt lịch, Admin Login & CRUD):
```bash
# Chạy headless
npm run test:e2e

# Chạy giao diện tương tác UI Mode
npm run test:e2e:ui
```

### 3. Kiểm tra kiểu dữ liệu & Lint
```bash
npm run typecheck
npm run lint
```

---

## Các Scripts dự kiến trong `package.json`

| Script | Mô tả |
| :--- | :--- |
| `npm run dev` | Khởi chạy Next.js dev server |
| `npm run build` | Build production bundle |
| `npm run start` | Khởi chạy production server |
| `npm run lint` | Kiểm tra ESLint |
| `npm run typecheck` | Kiểm tra TypeScript (`tsc --noEmit`) |
| `npm run db:migrate` | Chạy Prisma migration |
| `npm run db:seed` | Chạy script nạp dữ liệu mẫu |
| `npm run test` | Chạy Vitest unit & integration tests |
| `npm run test:e2e` | Chạy Playwright E2E tests |
