# Đối chiếu kế hoạch UI/UX — 12/12/2026

Đối chiếu `ui-ux-redesign-plan.md` với source và bằng chứng hiện có. “Đã triển khai” không đồng nghĩa với đã nghiệm thu trực quan.

| Yêu cầu | Bằng chứng hiện có | Trạng thái |
|---|---|---|
| Hệ thống màu, chữ, bố cục và focus trong `DESIGN.md`; so trang chủ trước/sau | `DESIGN.md`, `src/site.css`, `review-current/`, `review-after/` | Đã triển khai. Ảnh sau được chụp lúc 20:45, trước các thay đổi logo, CTA và nội dung lúc 20:55–21:01; cần ảnh bản cuối để so chính xác. |
| Trang chủ ưu tiên Shop Profit, Budget, 9 concept, ReelDay | `src/templates.mjs`, `content/fixtures/products.json`; ảnh review và Edge đã xem một phần | Đã triển khai; cần kiểm tra lại toàn bộ bản cuối trên desktop/mobile. |
| Form Shop Profit, nhóm trường, kết quả, reset và 8 ca oracle | `src/shop-profit*.mjs`, `tests/`, `npm run verify:ci`; Edge đã thử 10%, số âm, reset | Đã triển khai và kiểm tra tính toán; chưa xác nhận live region bằng screen reader thật. |
| Budget Start Here → Transactions → Dashboard, ảnh/crop, 9 concept có ví dụ | Template, fixture, manifest; kiểm tra 12 route ở 320px trước các thay đổi cuối | Đã triển khai; cần nhìn lại ảnh/crop và các trang concept trên bản cuối. |
| Việt hóa, không đổi tên sheet hoặc số liệu nguồn | Template, fixture, chú thích; ví dụ PDF có nguồn trong README | Đã rà source; cần xem lại bản render cuối. |
| 320×800, 390×844, 1365×900, zoom 200%, bàn phím, focus, tương phản, reduced motion, screen reader | `review-checklist.md` ghi từng phạm vi: đã có ảnh/kết quả trước sửa cuối, kiểm tra một phần 200% và keyboard | Chưa đủ bằng chứng cho toàn bộ bản cuối; chưa chạy screen reader thật và reduced motion. Không coi accessibility tree hoặc kiểm tra mã nguồn là thay thế. |
| `verify:ci`, URL trực tiếp, 404, dữ liệu sai, sửa/reset và luồng trình diễn | `npm run verify:ci` 8 test đạt; HTTP smoke kiểm 12 route, 10 media, 404; browser smoke trước và sau một phần sửa | Kiểm tra tự động đạt; browser smoke bản cuối và bộ ảnh bốn trang hai kích thước còn thiếu. |
| README/checklist mô tả đúng kết quả và giới hạn | `README.md`, `review-checklist.md`, `critique-2026-12-12.md` | Đã ghi giới hạn. Cập nhật tiếp sau khi có kiểm tra thực tế. |

Kết nối tới tab trình duyệt tích hợp được yêu cầu trả “Local browser access is unavailable for this chat” khi thử lại. Không dùng cửa sổ trình duyệt riêng của người dùng để thay thế. Kế hoạch chưa đạt đủ tiêu chí nghiệm thu cho đến khi các ô còn thiếu được kiểm tra trên bản cuối.

## Bổ sung bằng chứng — 12/12/2026

Tab `iab` đã kết nối và điều khiển được trong lượt này. Bộ ảnh bản build hiện tại: `review-final/` (home, Shop Profit, Budget và Product Image Batch Kit; desktop 1365×900 và mobile 390×844). Calculator đã được thao tác với dữ liệu sai, sửa và reset; `verify:ci` đạt. Chi tiết và phạm vi kiểm tra tại `review-checklist.md`.

**Chưa nghiệm thu toàn bộ:** còn thiếu kiểm tra đầy đủ bàn phím, vùng chạm, tương phản, zoom 200%, reduced motion, chín concept, luồng điều hướng đầy đủ và screen reader thật trên bản cuối. Quan sát một phần ở 320×800 không chứng minh toàn bộ responsive. Không dùng accessibility tree để xác nhận thông báo được đọc thành tiếng.

## Đối chiếu bổ sung — 13/12/2026

- So sánh thuộc tính hình học của từng path SVG hiển thị trong `src/icon-samples.mjs` với các SVG nguồn trong `products/commerce-outline-icons/assets/svg`: 10/10 khớp. Đây là đối chiếu hình học, không thay thế kiểm tra quyền cấp phép hoặc kiểm tra trực quan ở mọi kích thước.
- Kiểm tra bằng mắt ba ảnh `budget-start-here.png`, `budget-transactions.png`, `budget-dashboard.png` trong manifest: không thấy số phiên bản trong ảnh. Các năm và dữ liệu mẫu trong workbook được giữ lại. Không suy rộng kết quả này cho ảnh trên các nền tảng khác.
- CSV Indie cục bộ qua kiểm tra cấu trúc 60 dòng; kiểm tra nguồn mới chỉ từng phần và chưa chứng minh tính chính xác của tất cả bản ghi. Hai gian hàng đã bỏ khẳng định 60 kênh được xác minh trên ảnh bìa chính và làm rõ tình trạng dữ liệu. Đối chiếu checkout, ảnh/video thực tế và bản giao cho khách vẫn cần kiểm tra riêng.
