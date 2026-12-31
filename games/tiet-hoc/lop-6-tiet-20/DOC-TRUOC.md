# Tiết học tương tác · Lớp 6 · Tiết 20 · Kĩ thuật đếm

- Học sinh: `index.html?lop=<mã lớp>` · Thầy: `gv.html` (tạo mã lớp, chép link, đổi số lượng, xem ghi chép, mở kéo co).
- Bài 1, 2 (tủ quần áo), Bài 3 (con đường): mỗi lựa chọn của học sinh được ghi vào sổ và hiện trên bảng của thầy.
- Đấu trường: kéo co 2 đội, câu hỏi do máy tạo (`chung.js`). Kiểm tra đề: `node kiem-tra-cau.js chung.js`.
- Nối cả lớp bằng MQTT qua 2 máy chủ công cộng (broker.emqx.io và broker.hivemq.com, chạy song song), không cần tài khoản. Ghi chép chỉ nằm trên máy thầy (tải CSV).
- Thử nhiều thẻ trên một máy, không cần mạng: thêm `?thu=1` vào `gv.html`.
- Không có trong `games.js` (không hiện trên trang chủ).
- Lúc đầu mọi bài đều đóng; thầy mở từng bài trong `gv.html` thì học sinh mới vào được.
