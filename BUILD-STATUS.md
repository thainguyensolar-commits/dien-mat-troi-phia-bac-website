# Trạng thái bàn giao kỹ thuật

## Đã chuẩn bị
- Bộ mã nguồn Astro cho website đa trang.
- Giao diện responsive cho desktop và mobile.
- Trang chủ, giới thiệu, giải pháp, sản phẩm, báo giá tham khảo, quy trình, dự án, kiến thức, bài viết chi tiết và liên hệ.
- Dữ liệu trang chủ được tách vào `src/data/site.json` để biên tập qua CMS.
- Pages CMS config `.pages.yml` cho nội dung trang chủ, bài viết, dự án và thư viện ảnh.
- SEO cơ bản: title, description, canonical, Open Graph, LocalBusiness JSON-LD, FAQ JSON-LD, sitemap.xml và robots.txt.
- Nút gọi điện, Zalo, Google Maps; form hiện sao chép nội dung rồi mở Zalo.
- Ảnh logo được cắt từ hồ sơ năng lực người dùng đã cung cấp.

## Kiểm tra đã thực hiện
- JSON của package và dữ liệu website: hợp lệ.
- YAML của `.pages.yml`: phân tích cú pháp thành công.
- CSS: số ngoặc mở/đóng cân bằng.
- Kiểm tra build Astro chưa thực hiện được trong môi trường này vì npm registry không phân giải DNS (`EAI_AGAIN`). Vì vậy không tuyên bố mã nguồn đã build thành công.

## Cần hoàn tất khi đưa lên tài khoản thật
1. Chạy `npm install` và `npm run build` trong máy có kết nối npm registry.
2. Tạo GitHub repository và đẩy mã nguồn lên.
3. Kết nối repository với Cloudflare Pages.
4. Cấu hình tên miền và DNS, giữ nguyên bản ghi email/MX nếu đang sử dụng email tên miền.
5. Kết nối Pages CMS với repository.
6. Thay ảnh minh họa bằng ảnh công trình thật và xác nhận lại thông tin thương mại.
7. Xác minh Google Search Console và gửi sitemap.

## Giới hạn đã biết
- Ảnh ở các khu vực giải pháp/sản phẩm là ảnh minh họa từ Unsplash, không phải ảnh công trình của công ty.
- Trang dự án chưa có dự án thật; bản mẫu đang ở trạng thái nháp.
- Form liên hệ chưa gửi dữ liệu về máy chủ hoặc CRM; form sao chép nội dung và mở Zalo để khách tự gửi.
- Giá combo và sản lượng đang là mức tham khảo từ dữ liệu đã cung cấp; phải rà soát trước khi công bố.
- Chính sách bảo hành/trả góp chưa được khẳng định chung; cần công bố theo hợp đồng/chương trình thực tế.
