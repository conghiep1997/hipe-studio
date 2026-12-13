# Hipe Studio — hướng thiết kế

Không gian làm việc sáng để sản phẩm và bảng tính thật dẫn câu chuyện. Trang giới thiệu phục vụ việc khám phá; calculator ưu tiên nhập liệu và đọc kết quả.

## Màu và chữ

Nền `#F5F7F5`, bề mặt `#FFFFFF`, chữ `#183231`, hành động `#176B60`, vùng nhấn `#DCEFE9`, trạng thái concept `#8B5518`. Ảnh gốc giữ nguyên màu. Be Vietnam Pro dùng cho cả giao diện, thân bài 16px, tiêu đề gọn, số căn theo cột. Khoảng cách theo nhịp 8px.

## Bố cục và tương tác

Trang chủ mở bằng lời giới thiệu ngắn và Shop Profit cùng ảnh thật và nút thử. Budget dùng ba ảnh theo trình tự Start Here → Transactions → Dashboard, giữ nguyên tỉ lệ. Concept là danh mục gọn; ReelDay có khu riêng và luồng minh họa. Desktop đặt hình cạnh nội dung; mobile xếp một cột, đưa hành động lên trước hình.

Nút chính nền teal, chữ trắng; liên kết có gạch chân, focus viền rõ. Trạng thái luôn có chữ. Ảnh mở tab mới phải thông báo. Form nhóm theo loại chi phí, lỗi gắn trường, kết quả được thông báo; giảm chuyển động khi hệ điều hành yêu cầu.

## Thương hiệu và nguồn ảnh

Ảnh gốc `content/media/hipe-studio.png` do người dùng cung cấp được giữ nguyên; header và footer hiển thị vùng biểu tượng bằng CSS cạnh tên chữ. Các ảnh bảng tính giữ nguyên màu và tỷ lệ. Trên mobile, các vùng phóng đại được cắt bằng CSS từ ảnh gốc, đi cùng ảnh đầy đủ có liên kết mở tab mới. Nguồn, phiên bản và phạm vi chia sẻ của từng ảnh nằm trong `content/media-sources.json`.
