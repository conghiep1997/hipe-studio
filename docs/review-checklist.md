# Checklist thiết kế lại — 12/12/2026

## Trước và sau

- Trước: nền tối và hero dài đẩy Shop Profit xuống; ảnh Budget bị cắt hoặc quá nhỏ. Ảnh trước ở `review-current/`.
- Sau: palette sáng, Shop Profit và nút thử xuất hiện sớm; Budget giữ ảnh nguyên tỷ lệ, có vùng phóng đại mobile; form và kết quả gần nhau; concept có ví dụ và nhãn; ReelDay có sơ đồ luồng minh họa. Ảnh desktop/mobile của bốn trang ở `review-after/` được chụp trước khi thêm logo và CTA concept; không dùng ảnh đó để xác nhận những thay đổi sau cùng.
- Logo Hipe Studio do người dùng cung cấp đã được chép nguyên vẹn vào `content/media/hipe-studio.png` và ghi trong manifest; hash của source, bản repo và bản build khớp. Biểu tượng được đóng khung bằng CSS ở header/footer. Đã xem logo trong Microsoft Edge ở zoom 100% và 200%; biểu tượng và tên hiển thị trong header.
- Product Image Batch Kit hiện có ảnh thử nghiệm Orientation 6 từ fixture tổng hợp, với nhãn không phải sản phẩm thật hay kết quả xử lý; đã mở trang và xem ảnh cùng chú thích ở viewport giả lập 390×844 trong Microsoft Edge.

## Kiểm tra đã thực hiện

- `npm run verify:ci`: 8 test đạt, gồm tám ca oracle, dữ liệu sai, 12 slug/trạng thái, điểm đến CTA, manifest và thuộc tính alt/kích thước ảnh trên mọi trang; build tạo 12 route, 10 ảnh, so sánh media đầu ra với manifest và kiểm tra HTTP cả 12 URL trực tiếp, 10 media cùng 404 trên server tạm.
- Browser trong lượt trước cập nhật logo: đã mở trực tiếp 12 trang ở 320×800; không phát hiện tràn ngang cấp trang; chín concept có ví dụ và nhãn. Đã chụp bốn trang ở viewport 1365×900 và 390×844, xem ảnh và sửa lỗi Shop Profit chia hai cột trên mobile.
- Browser: đã diễn trang chủ → Shop Profit → Budget → concept. Form: rỗng, âm, số lượng 1.2 và giảm giá 101% báo lỗi; sửa 10% cho $95.50 / 42.4%; reset cho $118.00 / 47.2% / 2. Khi lỗi, kết quả cũ được thay bằng dấu gạch.
- Browser: Tab qua 23 điểm trên trang Shop Profit ở 320px; liên kết/nút có outline và các input có outline ở khung. Skip link hoạt động ở đầu thứ tự Tab. Không coi đây là kiểm tra toàn bộ mọi route bằng bàn phím.
- Browser: đo tương phản tự động các đoạn chữ có thể thấy trên trang chủ, Shop Profit, Budget và một concept; không phát hiện tổ hợp dưới 4.5:1 cho chữ thường hoặc 3:1 cho chữ lớn trong phạm vi phép đo. Chưa đo chữ trong ảnh gốc, trạng thái hover/lỗi hay mọi route; đây không phải kiểm định WCAG toàn diện.
- Microsoft Edge: đã dùng zoom trình duyệt 200% thực tế trên trang chủ và Shop Profit ở cửa sổ desktop 1920px; quan sát phần đầu và vùng form không thấy chồng lấp. Kiểm tra này không bao phủ toàn bộ nội dung của mọi trang ở 200%. Sau đó đã khôi phục zoom gốc 50%. Trước đó, bốn trang không tràn ngang ở viewport 683px.
- HTTP preview cổng 4186: trang chủ và trang Product Image Batch Kit trả 200; PNG/JPEG mới trả đúng MIME; đường dẫn không tồn tại trả HTTP 404. Server kiểm tra đã dừng.
- Bản sao source sau sửa tại `C:/Users/Admin/AppData/Local/Temp/hipe-http-clean-u4aye51k/showcase` không có `.git`, `dist`, `node_modules` đã chạy `verify:ci` thành công; build không cần Niche Forge hoặc ReelDay. Đây là bản sao source độc lập, không phải checkout Git sạch vì repo chưa có commit.

## Còn cần kiểm tra

- Bản cuối đã được xem qua Microsoft Edge: logo ở desktop, form Shop Profit tại 390×844 và ảnh fixture/CTA của Product Image Batch Kit tại 390×844. Ảnh `review-after/` vẫn chụp trước logo và các thay đổi cuối; cần chụp lại bốn trang desktop/mobile để có bộ bằng chứng cập nhật.
- Kiểm tra các trang còn lại ở zoom 200%, `prefers-reduced-motion`, tất cả route bằng bàn phím và kiểm tra bằng screen reader thật. Accessibility tree trước đó cho thấy nhãn trường, lỗi và kết quả, nhưng không chứng minh screen reader đã đọc thông báo.
- Đã chạy hai assessment độc lập theo workflow Impeccable; kết quả và giới hạn được ghi trong `docs/critique-2026-12-12.md`. Không có browser hoặc overlay cho lần review cuối; cần kiểm tra lại trực quan sau các sửa đổi.

- Lượt kiểm tra Edge sau critique: thay giảm giá 10% cho $95.50 / 42.4% / 3; nhập số lượng -1 thấy lỗi cạnh trường và kết quả bị xóa; reset về $118.00 / 47.2% / 2. Ở 390×844 thấy kết quả chính trước form và dòng tóm tắt ngay sau nhóm đầu. Đây là quan sát giao diện, không thay thế kiểm tra screen reader.

- Trong lượt kiểm tra tiếp theo, điều khiển Edge báo phát hiện thao tác của người dùng; đã dừng tương tác để tránh can thiệp. Bổ sung kiểm tra tự động mọi ảnh có alt, kích thước và thuộc danh sách media; sửa kích thước khai báo của fixture Orientation 6 theo chiều hiển thị 400×640. Chưa chụp lại bằng chứng cuối.

- Bổ sung `scripts/check-http.mjs` vào `verify:ci`: khởi động preview trên cổng tạm, kiểm tra status/nội dung route và MIME ảnh, xác nhận 404 rồi dừng server. Lần chạy đầu phát hiện server dùng chunked response nên không có `Content-Length`; phép kiểm tra đã chuyển sang đọc nội dung thật và chạy lại đạt. Đây là HTTP smoke, không thay thế browser.

- Ảnh comment do người dùng cung cấp cho thấy trang chủ bản có logo ở viewport 1185×848: tên/ảnh Shop Profit và nút thử xuất hiện trong vùng nhìn đầu. Ảnh có khung đánh dấu header, chỉ là bằng chứng một viewport, không thay bộ ảnh bốn trang hoặc kiểm tra mobile.

## Kiểm tra bổ sung trên in-app browser — 12/12/2026

- CUA đã mở và điều khiển tab `iab` tại cổng 4173; lỗi kết nối của lượt trước không tái hiện. Ảnh bản build hiện tại ở `review-final/`: bốn trang home, Shop Profit, Budget và Product Image Batch Kit, mỗi trang tại 1365×900 và 390×844 (ảnh toàn trang). Logo, CTA concept và fixture xuất hiện trong bộ ảnh; ảnh cũ `review-after/` không đại diện bản cuối.
- Ở 320×800 đã quan sát đầu trang chủ, Shop Profit và Budget; trang chủ hiện logo, số mẫu và CTA; crop Start Here trên Budget và ảnh đầy đủ cùng liên kết mở lớn hiển thị. Đây chưa phải kiểm tra toàn bộ nội dung ở 320px.
- Trên calculator, nhập rỗng, -1, 1.2 và giảm giá 101% lần lượt xuất hiện thông báo lỗi; kết quả bị thay bằng dấu gạch. Sửa giảm giá thành 10% cho $95.50 / 42.4% / 3; reset cho $118.00 / 47.2% / 2. Đã dùng CUA thao tác trực tiếp, nhưng chưa nghe bằng screen reader.
- `npm run verify:ci` chạy lại thành công: 8 test, build 12 route và 10 ảnh, HTTP smoke home, 12 route, 10 media và 404.
- Chưa kiểm tra đầy đủ luồng bàn phím, vùng chạm, tương phản bản cuối, zoom 200%, reduced motion, toàn bộ chín concept và thông báo bằng screen reader thật. Chưa diễn lại đầy đủ chuỗi trang bằng liên kết ở lượt này. Không coi ảnh, accessibility tree hay test tự động là bằng chứng thay thế cho những việc đó. Kế hoạch chưa đủ điều kiện nghiệm thu.
