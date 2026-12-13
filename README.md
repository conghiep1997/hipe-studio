# Hipe Studio Showcase

Portfolio tĩnh để duyệt 12 sản phẩm Hipe Studio. Build chỉ cần Node.js; không cần Niche Forge hay ReelDay sau khi checkout.

## Chạy local

```powershell
npm run build
npm run preview
```

Mở [http://127.0.0.1:4173/](http://127.0.0.1:4173/). `npm run preview` phục vụ `dist/`, mở URL sản phẩm trực tiếp và trả trang `dist/404.html` cùng HTTP 404 cho đường dẫn không tồn tại. Đổi cổng bằng biến môi trường `PORT`.

## Kiểm tra

```powershell
npm run verify:ci
```

`verify:ci` chạy bộ test, gồm 8 ca oracle; build tạo 12 route, so sánh media đầu ra với manifest và kiểm tra HTTP các route, ảnh, module trình duyệt và 404 trên server tạm. Các bước browser đã làm, ảnh trước/sau và phần chưa xác nhận được ghi trong [checklist](docs/review-checklist.md); [bảng đối chiếu nghiệm thu](docs/acceptance-audit.md) liên kết từng yêu cầu với bằng chứng.


## Demo tương tác

- `/products/table-to-csv-extension/`: chọn cột từ bảng HTML mẫu, xem và sao chép CSV. Mọi ô được đặt trong dấu ngoặc kép; ô bắt đầu bằng ký hiệu công thức (kể cả sau khoảng trắng/ký tự điều khiển) được thêm dấu nháy đơn để bảo vệ khi mở bằng bảng tính.
- `/products/product-listing-ai-playbook/`: thay tên, thông tin, khách hàng và giọng văn để xem/sao chép prompt theo mẫu. Không gọi AI.
- Mọi trang sản phẩm có biểu mẫu Lite: kiểm tra email và xác nhận nhận tin, báo lỗi tại trường và thông báo kết quả. Đây là bản demo cục bộ, không gửi/lưu email hay tạo đăng ký thật. Nút chỉ hoạt động khi JavaScript đã khởi tạo.

Kiểm thử gồm logic CSV/prompt/validation, adapter trình duyệt với DOM giả lập và kiểm tra HTTP các module. Chưa thay thế kiểm thử bằng trình duyệt và công nghệ hỗ trợ thực tế.

## Cấu trúc nội dung

- `content/fixtures/products.json`: danh mục, trạng thái và ví dụ concept.
- `content/media-sources.json`: danh sách cho phép build, nguồn/version và phạm vi chia sẻ.
- `content/media/`: ảnh đã chọn và logo Hipe Studio do người dùng cung cấp; không có workbook hoặc phụ thuộc đường dẫn nguồn.
- `src/`: template, CSS và phép tính độc lập.
- `assets/fonts/`: Be Vietnam Pro subset cho Latin và tiếng Việt, kèm SIL OFL 1.1.
- `scripts/build.mjs`: chỉ chép ảnh trong manifest vào `dist/`.

Thêm sản phẩm bằng slug mới trong `content/fixtures/products.json`, khai báo trạng thái và ví dụ/hành động. Khi cập nhật ảnh, sao chép tệp được phép vào `content/media/`, ghi nguồn, phiên bản và phạm vi chia sẻ trong `content/media-sources.json`, cập nhật kích thước trong `src/templates.mjs`, rồi chạy `npm run verify:ci`.

## Trạng thái nội dung

Shop Profit Calculator là Bản duyệt v0.1.0; Budget là Bản duyệt RC5; chín SKU là Concept; ReelDay Studio là Ứng dụng cục bộ trong nhóm Công cụ liên quan. Ví dụ trên concept là giả lập. Ví dụ PDF 12 trang của Product Listing AI Playbook dựa trên `products/product-listing-ai-playbook/examples/prebuild-sample-cases.md` trong Niche Forge; đây là bản biên tập mẫu, không phải đầu ra của công cụ đã phát hành. Ảnh ReelDay v7 chỉ dùng cho review, quyền phân phối đang chờ. Showcase không có checkout, tài khoản, telemetry hay upload.

## Repo

`D:\Projects\Web\hipe-studio-showcase` · Git repo độc lập. Demo local: [http://127.0.0.1:4173/](http://127.0.0.1:4173/).

Ảnh bản build hiện tại và kết quả kiểm tra bổ sung trong [checklist](docs/review-checklist.md) và [review-final](docs/review-final/). Các tiêu chí accessibility và browser còn thiếu được ghi trong [đối chiếu nghiệm thu](docs/acceptance-audit.md); dự án chưa được xác nhận nghiệm thu toàn bộ.
