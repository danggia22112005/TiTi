# Hướng dẫn Cấu hình Email thật & Deploy Production — TiTi Studio

## 1. Cấu hình gửi Email thật khi khách đăng ký

Hệ thống đã tích hợp sẵn **2 nhà cung cấp Email** trong `src/lib/email.ts`. Khi khách gửi form Đặt lịch / Liên hệ (`POST /api/bookings`), hệ thống sẽ tự động gửi:
1. **Email xác nhận** tới chính hộp thư của khách hàng (kèm mã yêu cầu & chi tiết lịch hẹn).
2. **Email thông báo Lead mới** tới hộp thư Admin (`ADMIN_NOTIFY_EMAIL`).

### Cách A — Dùng Gmail SMTP (Miễn phí, chạy ngay cả trên Localhost, không cần mua tên miền)
1. Bật **Xác minh 2 bước (2-Step Verification)** cho tài khoản Google của bạn.
2. Vào [Google App Passwords](https://myaccount.google.com/apppasswords), tạo một **App Password** 16 ký tự (ví dụ tên: `TiTi Studio`).
3. Thêm vào file `.env`:
```env
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="465"
SMTP_SECURE="true"
SMTP_USER="your-gmail@gmail.com"
SMTP_PASS="xxxx xxxx xxxx xxxx"
EMAIL_FROM="TiTi Studio <your-gmail@gmail.com>"
ADMIN_NOTIFY_EMAIL="your-gmail@gmail.com"
```
4. Khởi động lại server (`npm run dev`), thử đăng ký trên `/contact` → Email sẽ gửi thẳng vào hộp thư thật ngay lập tức!

### Cách B — Dùng Resend (Khuyên dùng khi đã có tên miền riêng trên Vercel)
1. Đăng ký tài khoản miễn phí tại [resend.com](https://resend.com) (3.000 email/tháng).
2. Xác thực tên miền (DNS SPF/DKIM) và tạo API Key.
3. Thêm vào `.env` (hoặc Vercel Environment Variables):
```env
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxx"
EMAIL_FROM="TiTi Studio <hello@yourdomain.com>"
ADMIN_NOTIFY_EMAIL="admin@yourdomain.com"
```
> *Lưu ý:* Nếu có cả `RESEND_API_KEY` và `SMTP_*`, hệ thống sẽ ưu tiên dùng **Resend**.

---

## 2. Những việc cần làm trước khi Deploy lên Production

### Bước 1: Chuyển Database từ SQLite sang PostgreSQL
SQLite (`file:./dev.db`) chỉ phù hợp cho máy local hoặc VPS có ổ đĩa cố định. Nếu deploy lên **Vercel / Netlify / Serverless**, **bắt buộc dùng PostgreSQL** (miễn phí tại [Neon](https://neon.tech), [Supabase](https://supabase.com) hoặc [Railway](https://railway.app)):
1. Mở `prisma/schema.prisma`, đổi dòng `provider`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Cập nhật `DATABASE_URL` bằng chuỗi kết nối PostgreSQL từ Neon/Supabase.
3. Chạy lệnh tạo bảng & nạp dữ liệu ban đầu trên Production DB:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

### Bước 2: Thiết lập biến môi trường Production
Trên bảng điều khiển **Vercel / Railway / Render**, cấu hình đầy đủ các biến sau:
- `DATABASE_URL`: Chuỗi kết nối PostgreSQL
- `JWT_SECRET`: Chuỗi ngẫu nhiên tối thiểu 64 ký tự (chạy `openssl rand -hex 32`)
- `ADMIN_SEED_EMAIL`: Email đăng nhập Admin thật của bạn
- `ADMIN_SEED_PASSWORD`: Mật khẩu mạnh (tuyệt đối không dùng mật khẩu seed mặc định!)
- `NEXT_PUBLIC_SITE_URL`: URL website thật (vd: `https://titistudio.com`) — dùng cho `sitemap.xml`, `robots.txt` và link trong email thông báo
- Biến Email: `RESEND_API_KEY` + `EMAIL_FROM` + `ADMIN_NOTIFY_EMAIL` (hoặc bộ `SMTP_*`)

### Bước 3: Deploy lên Vercel (Nhanh nhất cho Next.js)
1. Đẩy mã nguồn lên GitHub (file `.env` và `prisma/*.db` đã nằm trong `.gitignore`).
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → chọn repository.
3. Nhập toàn bộ biến môi trường ở Bước 2.
4. Bấm **Deploy** (`package.json` đã cấu hình sẵn `"postinstall": "prisma generate"` và `"build:ci": "prisma generate && next build"`).
5. Sau khi deploy xong, kiểm tra trạng thái hệ thống tại:
   `https://yourdomain.com/api/health` → phải trả về `"database": "connected"` và `"emailProvider": "smtp"` hoặc `"resend"`.
