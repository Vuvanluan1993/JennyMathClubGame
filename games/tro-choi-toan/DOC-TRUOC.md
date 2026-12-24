# Jenny Math Games – Clb Học Toán cùng Jenny

73 trò chơi toán cho tiểu học và cấp 2, trong đó có 10 game hành động (thẻ 🎮 Game). Chạy ngay trên trình duyệt, không cần mạng, không cần cài đặt.

## Cách dùng
- Mở file `index.html` bằng Chrome, Safari hoặc Edge.
- Trang chủ có các thẻ: 🎮 Game (game hành động), Hôm nay (3 trò mỗi ngày), Tính, Số học, Hình – Đại, Logic, Tất cả. Nút 🎒 để lọc Tiểu học / Cấp 2.
- Nút 📊 mở Bảng thành tích (xem số sao, in ra giấy).
- Mỗi trò có 3 mức, mỗi mức tối đa 3 sao. Đề được sinh ngẫu nhiên mỗi lần chơi.
- Số sao lưu ngay trên máy và trình duyệt của người chơi.

## Cấu trúc thư mục
- `index.html` – trang chủ. `thanh-tich.html` – bảng thành tích.
- `g/` – mỗi trò một file.
- `assets/common.css`, `assets/common.js` – giao diện và khung dùng chung (nút Home, mức độ, chấm sao, âm thanh, bàn phím số, khung câu hỏi).
- `assets/games.js` – danh sách trò chơi hiện trên trang chủ.

## Thêm trò mới
1. Chép một file trong `g/` làm mẫu, sửa phần `J.init({...})` và hàm `start`.
2. Thêm 1 dòng vào `assets/games.js` (id trùng tên file; k là nhóm: ar, so, sh, hh, lg).

## Đưa lên mạng
Chép cả thư mục vào một repo GitHub rồi bật GitHub Pages là chạy.
