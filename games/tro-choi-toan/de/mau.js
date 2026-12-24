/* MẪU BỘ CÂU HỎI
   loai: 'tn' = trắc nghiệm (chon: các lựa chọn, dung: vị trí đáp án đúng, tính từ 0)
         'so' = điền số (dap: đáp số; có thể là mảng nhiều cách viết, ví dụ ['0,5','1/2'])
   Cách viết toán trong chữ:  {3/4} → phân số;  x^2 hoặc x^{10} → số mũ;  sqrt(16) → căn;  **chữ đậm**
   hinh: đường dẫn ảnh (không bắt buộc).  goi_y, giai: không bắt buộc. */
window.DE={ten:'Dấu hiệu chia hết',lop:'Lớp 6',nguon:'Sách CLB lớp 6 – Tuần mẫu',cau:[
{loai:'tn',de:'Số nào sau đây chia hết cho cả 2 và 5?',chon:['1 235','4 052','7 310','9 001'],dung:2,goi_y:'Số chia hết cho cả 2 và 5 thì có chữ số tận cùng là gì?',giai:'Số chia hết cho cả 2 và 5 phải có tận cùng là 0. Chỉ có **7 310** thỏa mãn.'},
{loai:'so',de:'Tìm chữ số * để số 4*7 chia hết cho 9.',dap:7,goi_y:'Tổng các chữ số phải chia hết cho 9.',giai:'4 + * + 7 = 11 + *. Để tổng chia hết cho 9 thì * = **7** (tổng bằng 18).'},
{loai:'tn',de:'Tổng 3^{10} + 3^{11} chia hết cho số nào sau đây?',chon:['4','5','7','11'],dung:0,goi_y:'Đặt 3^{10} làm thừa số chung.',giai:'3^{10} + 3^{11} = 3^{10}(1 + 3) = 3^{10} · 4, nên chia hết cho **4**.'},
{loai:'so',de:'Có bao nhiêu số tự nhiên có hai chữ số chia hết cho 3?',dap:30,goi_y:'Số nhỏ nhất là 12, số lớn nhất là 99.',giai:'Các số đó là 12, 15, …, 99. Số các số: (99 − 12) : 3 + 1 = **30**.'},
{loai:'tn',de:'Biết {a/12} là phân số tối giản và 0 < a < 12. Có bao nhiêu giá trị của a?',chon:['3','4','5','6'],dung:1,giai:'a phải nguyên tố cùng nhau với 12: a ∈ {1; 5; 7; 11}. Có **4** giá trị.'},
{loai:'so',de:'Tìm số tự nhiên nhỏ nhất khác 0 chia hết cho cả 6, 8 và 9.',dap:72,goi_y:'Đó là bội chung nhỏ nhất của ba số.',giai:'6 = 2 · 3; 8 = 2^3; 9 = 3^2. BCNN = 2^3 · 3^2 = **72**.'}
]};
