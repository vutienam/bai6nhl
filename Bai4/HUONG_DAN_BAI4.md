# BÀI 4 - HƯỚNG DẪN TỰ THỰC HIỆN (WordPress + Hosting miễn phí)

Bài này KHÔNG thể làm hộ bằng code - bạn phải tự thao tác trên hosting.
Các bước thực hiện (khoảng 1-2 giờ):

## Bước 1: Đăng ký hosting miễn phí
- Vào https://www.infinityfree.com/ (khuyên dùng, vì 000webhost đã ngừng hoạt động)
- Đăng ký tài khoản -> Create Account -> chọn subdomain miễn phí
  (ví dụ: tenban-shop.infinityfreeapp.com)

## Bước 2: Cài WordPress
- Trong Control Panel của InfinityFree -> mở "Softaculous Apps Installer"
- Chọn WordPress -> Install -> điền tên site, tài khoản admin -> Install
- Sau vài phút truy cập: http://<domain-cua-ban>/wp-admin để đăng nhập

## Bước 3: Cài theme và tùy chỉnh
- Appearance -> Themes -> Add New -> tìm "Astra" (hoặc Storefront/Zakra/OceanWP) -> Install -> Activate
- Appearance -> Customize:
  + Đổi màu chủ đạo (Global -> Colors)
  + Thêm logo (Header -> Site Identity -> upload logo)
  + Tạo menu: Appearance -> Menus -> tạo menu gồm: Trang chủ, Sản phẩm, Giới thiệu, Liên hệ

## Bước 4: Tạo các trang nội dung
- Pages -> Add New, tạo 4 trang:
  1. Trang chủ (đặt làm Homepage: Settings -> Reading -> Static page)
  2. Sản phẩm: thêm ít nhất 3 sản phẩm giả lập (tên + hình + giá + mô tả)
  3. Giới thiệu: giới thiệu về shop
  4. Liên hệ: thông tin liên hệ hoặc form (có thể cài plugin WPForms Lite)

## Bước 5: Cài Yoast SEO và tối ưu
- Plugins -> Add New -> tìm "Yoast SEO" -> Install -> Activate
- Mở 1 trang (ví dụ Trang chủ) -> kéo xuống phần Yoast SEO:
  + Nhập Focus keyphrase (từ khóa chính, ví dụ "shop áo thun")
  + Viết SEO title và Meta description có chứa từ khóa
  + Đảm bảo từ khóa xuất hiện trong tiêu đề, đoạn đầu, nội dung
  + Thêm hình có alt text chứa từ khóa
  + Chỉnh đến khi đèn Yoast chuyển XANH ("Good SEO") -> chụp màn hình làm minh chứng

## Bước 6: Nộp bài
- Kiểm tra website truy cập được công khai (mở bằng trình duyệt ẩn danh)
- Đưa link website vào báo cáo + chụp các màn hình minh chứng:
  trang chủ, trang sản phẩm, kết quả Yoast SEO đèn xanh, trang quản trị WP
