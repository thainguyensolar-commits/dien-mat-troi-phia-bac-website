# Điện mặt trời Phía Bắc — Website

Website tĩnh xây dựng bằng Astro, tối ưu SEO cơ bản và có thể quản trị nội dung qua Pages CMS.

## Công nghệ
- Astro 5 (static site generation)
- Cloudflare Pages (hosting)
- Pages CMS (CMS miễn phí, chỉnh sửa file trong GitHub)
- GitHub (lưu mã nguồn và nội dung)

## Chạy trên máy tính
Yêu cầu Node.js 20.3+.

```bash
npm install
npm run dev
```

Mở địa chỉ local do Astro cung cấp.

## Build kiểm tra

```bash
npm run build
npm run preview
```

Thư mục xuất bản: `dist/`.

## Xuất bản Cloudflare Pages
1. Đẩy toàn bộ thư mục này lên một GitHub repository.
2. Đăng nhập Cloudflare, vào Workers & Pages → Create → Pages → Connect to Git.
3. Chọn repository.
4. Build command: `npm run build`; Build output directory: `dist`.
5. Deploy.
6. Trong dự án Pages, mở Custom domains và thêm `dienmattroiphiabac.com` và `www.dienmattroiphiabac.com` theo hướng dẫn DNS của Cloudflare.

Cloudflare có thể yêu cầu cấu hình DNS hoặc nameserver. Không xóa bản ghi email/MX hiện có nếu tên miền đang dùng email.

## Thiết lập Pages CMS
1. Mở https://app.pagescms.org và đăng nhập bằng GitHub.
2. Cài GitHub App Pages CMS, chỉ cấp quyền vào repository website này.
3. Chọn repository.
4. Pages CMS đọc cấu hình `.pages.yml` ở thư mục gốc.
5. Vào Nội dung website để sửa dữ liệu trang chủ; vào Bài viết kiến thức để tạo bài; tải ảnh vào thư viện Hình ảnh tải lên.
6. Save sẽ tạo commit GitHub; Cloudflare Pages tự build lại khi có commit trên nhánh production.

Người biên tập có thể được mời qua email trong Pages CMS và không nhất thiết phải có tài khoản GitHub. Người quản lý repository cần tài khoản GitHub.

## Trước khi xuất bản
- Xác nhận tên pháp lý, địa chỉ, hotline và các liên kết mạng xã hội.
- Thay ảnh minh họa bằng ảnh công trình thật đã được phép sử dụng.
- Kiểm tra giá combo, sản lượng, model thiết bị và điều kiện bảo hành trước khi công bố.
- Xác minh website trong Google Search Console.
- Thử gửi form tư vấn trên điện thoại và máy tính.

## Form liên hệ
Form hiện không lưu dữ liệu trên máy chủ. Khi gửi, website sao chép nội dung và mở Zalo để khách hàng dán/gửi. Muốn tự động nhận lead vào CRM/email cần tích hợp dịch vụ form hoặc backend riêng.

## Cập nhật nội dung
- Thông tin trang chủ: `src/data/site.json`
- Bài viết: `src/content/posts/*.md`
- Dự án: `src/content/projects/*.md`
- Hình tải lên từ CMS: `public/uploads/`
