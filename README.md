# Hệ Thống Định Giá Bất Động Sản AI (BDS.AI)

Đây là ứng dụng định giá bất động sản sử dụng AI, được xây dựng với Next.js 14, Prisma, PostgreSQL và TailwindCSS.

## Tính năng chính
- 🏠 **Định giá AI**: Tính toán giá trị nhà đất dựa trên diện tích, vị trí và pháp lý.
- 📊 **Phân tích dữ liệu**: So sánh giá thị trường và hiển thị biểu đồ trực quan.
- 📜 **Lịch sử**: Lưu trữ và quản lý các lượt định giá của người dùng.
- 🛡️ **Quản trị**: Dashboard dành cho Admin để quản lý hệ thống.
- 📱 **Responsive**: Giao diện hiện đại, tối ưu cho cả điện thoại và máy tính.

## Công nghệ sử dụng
- **Frontend**: Next.js 14 (App Router), TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: NextAuth
- **Charts**: Recharts

## Hướng dẫn Chạy Local

### 1. Chuẩn bị
- Đảm bảo bạn đã cài đặt Node.js 18+
- Có một database PostgreSQL (có thể dùng Supabase hoặc Neon.tech)

### 2. Cấu hình môi trường
Tạo file `.env` từ `.env.example` và điền thông tin:
```bash
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Cài đặt và Chạy
```bash
# Cài đặt dependencies
npm install

# Đồng bộ database schema
npx prisma db push

# Khởi chạy chế độ phát triển
npm run dev
```
Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt của bạn.

## Hướng dẫn Deploy lên Vercel

1. **Push code lên GitHub**: Đưa project của bạn lên một repository GitHub.
2. **Import vào Vercel**: Truy cập [Vercel](https://vercel.com), chọn project và kết nối với GitHub.
3. **Cấu hình Environment Variables**:
   - Thêm `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL` vào phần Settings -> Environment Variables.
4. **Deploy**: Nhấn Deploy. Vercel sẽ tự động build và cung cấp link truy cập.

---
Bản quyền © 2024 BDS.AI. Phát triển bởi Senior Full-Stack AI Engineer.
