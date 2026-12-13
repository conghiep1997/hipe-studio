# Hipe Studio Showcase — review và kế hoạch cải thiện UI/UX

Ngày 12/12/2026. Phạm vi: bản local tại `http://127.0.0.1:4173/`, trang chủ, Shop Profit, Budget, concept, điều hướng chung, nội dung và trải nghiệm mobile. Áp dụng frontend-design (bố cục và thiết kế có chủ đích), Impeccable (Experience cho portfolio, Operate cho calculator), ui-accessibility-review (bàn phím, form, độ tương phản và mobile). Review trực quan tại 1365×900 và 390×844; ảnh trước thay đổi nằm trong `docs/review-current/`.

## Kết luận review

Bản hiện tại chưa thể hiện rõ một studio trình bày sản phẩm. Nền xanh tối phủ hầu hết các bề mặt; chữ trắng cỡ lớn và khoảng trống mở đầu chiếm ưu thế, trong khi sản phẩm xuất hiện muộn. Các trang chi tiết dùng gần như cùng một công thức trình bày nên Budget, Shop Profit và concept thiếu cá tính riêng. Những thay đổi trước tập trung vào lỗi và câu chữ, vì vậy chưa tạo thay đổi đủ rõ về cảm nhận thị giác.

### Các vấn đề cần sửa

| Ưu tiên | Vị trí | Vấn đề / tác động |
|---|---|---|
| P0 | Trang chủ, toàn site | Nền tối đồng nhất làm giao diện nặng, tương phản trực quan mạnh với ảnh Excel nền trắng; chưa theo hướng nền trung tính sáng trong plan gốc. |
| P0 | Trang chủ đầu trang | Hero rất lớn, chung chung, không cho thấy sản phẩm hoặc hành động ngay; trên điện thoại phải cuộn mới tới Shop Profit. |
| P1 | Shop Profit | Màn hình đầu dành nhiều chỗ cho mô tả; form và kết quả nằm sâu, gây chậm cho mục tiêu thử trong một phút. Cần cân đối lại thứ tự và mật độ. |
| P1 | Budget | Ba thumbnail trên desktop bị crop mất nội dung; trên mobile ảnh toàn bảng quá nhỏ. Walkthrough cần ảnh nguyên tỉ lệ, crop có chủ đích và chú thích gắn với dữ liệu mẫu. |
| P1 | Concept | Chín mục lặp lại nhãn và liên kết; trên mobile danh sách dài, khó quét. Trang chi tiết còn nhiều chữ tiếng Anh như brief, claim, planner trong ví dụ. |
| P1 | Điều hướng | Trạng thái và bối cảnh lặp ở nhiều nơi; liên kết quay về và CTA cần đồng nhất với nhóm sản phẩm. Các link mở ảnh lớn cần báo rõ mở tab mới. |
| P1 | Form / accessibility | Cần xác nhận lại focus, lỗi cạnh trường và thông báo kết quả bằng công nghệ hỗ trợ; font, vùng chạm và tương phản phải được đo trên palette mới. |
| P2 | ReelDay | Contact sheet video không cho thấy giao diện Studio; cần luồng minh họa có nhãn hoặc ảnh phiên local sạch nếu có thể tạo. Không suy diễn quyền phân phối. |
| P2 | Nội dung | Thuật ngữ tiếng Anh trong lời dẫn chưa nhất quán. Giữ tên sản phẩm và tên sheet gốc; giải thích các thuật ngữ tài chính bằng tiếng Việt và giữ đúng số liệu nguồn. |

## Hướng thiết kế đề xuất

**Một không gian làm việc sáng, lấy bảng tính thật làm trọng tâm.** Nền xám trắng `#F5F7F5`, bề mặt trắng `#FFFFFF`, chữ xanh mực `#183231`, màu chính teal đậm `#176B60`, xanh nhạt `#DCEFE9` cho vùng nhấn và cam đất đậm `#8B5518` cho trạng thái concept. Đây là palette khởi điểm, phải đo độ tương phản sau khi áp dụng; ảnh gốc giữ nguyên màu. Sử dụng Be Vietnam Pro có sẵn, tiêu đề giảm kích thước, thân bài 16–18px, độ rộng đoạn vừa đọc và số liệu căn cột.

Trang chủ mở bằng giới thiệu ngắn và ảnh Shop Profit đủ lớn cùng nút thử ngay trong viewport desktop; trên mobile đưa tên sản phẩm, hành động và một crop kết quả lên ngay sau lời dẫn. Budget dùng bố cục và ảnh Dashboard khác biệt, với ba bước rõ ràng. Concept là danh mục gọn, nhóm theo mục đích nếu dữ liệu hỗ trợ, chỉ một nhãn trạng thái cho mỗi mục. ReelDay giữ một khu riêng có luồng tạo tác vụ → render → MP4 được ghi là minh họa.

```text
Desktop:  [Hipe Studio | điều hướng]
          [Giới thiệu ngắn | ảnh Shop Profit + thử ngay]
          [Budget: ảnh Dashboard | mô tả + walkthrough]
          [Danh mục concept gọn] [Công cụ liên quan]

Mobile:   [Hipe Studio | điều hướng gọn]
          [Giới thiệu + thử Shop Profit]
          [Crop kết quả đọc được]
          [Budget + ảnh và CTA]
          [Concept] [Công cụ liên quan]
```

## Các bước thực hiện

1. **Thiết kế lại hệ thống hình ảnh.** Cập nhật `DESIGN.md` trước CSS: palette và vai trò màu, thang chữ, khoảng cách, nút, focus, trạng thái và cách trình bày ảnh. Làm bản dựng desktop/mobile trang chủ với nội dung thật; so ảnh trước/sau để xác nhận sản phẩm xuất hiện sớm và thay đổi có thể nhìn thấy ngay.
2. **Dựng lại trang chủ.** Giảm chiều cao hero, đưa Shop Profit và CTA vào vùng nhìn đầu; làm section Budget có nhịp riêng; tái cấu trúc danh mục chín concept, tránh lặp trạng thái; làm rõ nhóm ReelDay. Giữ đủ route, trạng thái và thứ tự ưu tiên sản phẩm.
3. **Dựng lại trang Shop Profit.** Rút gọn phần mở đầu; đặt form và kết quả gần nhau, nhóm input theo giá, chi phí đơn vị và chi phí cả lô. Trên desktop giữ kết quả dễ quan sát khi thay số; mobile để kết quả ở vị trí dễ thấy mà không che trường. Duy trì tính toán, dữ liệu mẫu và reset.
4. **Dựng lại Budget và concept.** Budget trình bày Start Here → Transactions → Dashboard, kèm hình có chú thích và crop đủ đọc; mở ảnh lớn khi cần. Concept cho thấy ví dụ cụ thể và nhãn giả lập ở gần nội dung. Kiểm tra đủ cả chín trang, không chỉ một mẫu.
5. **Việt hóa lời dẫn.** Rà toàn bộ 12 trang; thay jargon có thể dịch trong mô tả và CTA; giữ tên sản phẩm, tên sheet, tên cột và số trong ảnh gốc. Kiểm tra các nhãn giống nhau dùng cùng một từ và không tạo claim mới.
6. **Accessibility và responsive.** Kiểm tra thực tế ở 320×800, 390×844, desktop 1365×900 và zoom 200%; bàn phím đi hết luồng; focus rõ, target tối thiểu 44px khi khả thi, màu chữ tương phản tối thiểu 4.5:1, tiêu đề lớn 3:1. Kiểm tra `prefers-reduced-motion`, alt ảnh, báo lỗi gắn với trường và đọc được bằng screen reader; ghi rõ công cụ thực dùng và giới hạn nếu có.
7. **Kiểm tra hồi quy.** Chạy `npm run verify:ci`; kiểm tra URL trực tiếp, 404, dữ liệu trống/âm/không nguyên và phần trăm ngoài phạm vi, sửa số và reset. Đối chiếu 8 ca oracle; mặc định $118.00 / 47.2% / 2. Diễn lại trang chủ → Shop Profit → Budget → concept, chụp desktop/mobile sau sửa và ghi checklist trước/sau.

## Tiêu chí nghiệm thu

- Trang đầu có sản phẩm thật và hành động rõ trong viewport desktop; trên mobile người xem tiếp cận Shop Profit ngay sau lời dẫn, không phải đi qua một hero dài.
- Palette sáng, ảnh Excel dễ đọc, CTA và trạng thái có phân cấp rõ; ba loại trang Shop Profit, Budget và concept nhận diện được ngay bằng bố cục và nội dung.
- Có ảnh trước/sau cho trang chủ, Shop Profit, Budget và một concept ở desktop/mobile; khắc phục các lỗi đọc, điều hướng và thao tác được phát hiện khi review.
- Không mất 12 route, nhãn trạng thái, hình ảnh có nguồn, nội dung giả lập, 8 ca tính gốc hoặc chức năng demo; `verify:ci` và smoke trên browser đạt.
- README và checklist mô tả chính xác cách chạy, kết quả thực tế, trường hợp chưa kiểm tra và bằng chứng; không báo đạt chỉ từ kiểm tra mã nguồn.
