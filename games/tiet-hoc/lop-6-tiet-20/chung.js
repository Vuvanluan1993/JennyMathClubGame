/* Phần dùng chung của trang học sinh (index.html) và trang giáo viên (gv.html).
   - Cấu hình số lượng (áo, quần, giày, đường)
   - Kênh nối cả lớp (MQTT qua 2 máy chủ công cộng; thêm ?thu=1 để thử nhiều thẻ trên 1 máy, không cần mạng)
   - Bộ tạo câu hỏi Đấu trường (đáp án tính bằng cách đếm thật, không dùng công thức nhẩm)
*/
(function () {
  'use strict';
  var MAU = [['#E5484D', 'đỏ', 'Đ'], ['#2F7DE1', 'xanh', 'X'], ['#FFC93C', 'vàng', 'V'], ['#8E5BD9', 'tím', 'T'], ['#FF8A3D', 'cam', 'C']];
  var CHU_HOA = 'ABCDEGHIK', CHU_THUONG = 'abcdeghiklmnopq';
  var LOAI = ['Áo', 'Quần', 'Giày'];
  var MAC_DINH = { b1: [2, 3], b2: [2, 2, 2], b3: [3, 3] };

  function kep(x, a, b) { x = Math.round(+x) || a; return Math.max(a, Math.min(b, x)); }
  function suaCfg(c) {
    c = c || {};
    var b1 = (c.b1 || MAC_DINH.b1).slice(0, 2), b2 = (c.b2 || MAC_DINH.b2).slice(0, 3), b3 = (c.b3 || MAC_DINH.b3).slice(0, 3);
    while (b1.length < 2) b1.push(2); while (b2.length < 3) b2.push(2); while (b3.length < 2) b3.push(2);
    var m3 = b3.length === 3 ? 3 : 5;
    return { b1: b1.map(function (x) { return kep(x, 1, 5); }), b2: b2.map(function (x) { return kep(x, 1, 3); }), b3: b3.map(function (x) { return kep(x, 1, m3); }) };
  }
  function chuoiCfg(c) { return [c.b1, c.b2, c.b3].map(function (a) { return a.join('.'); }).join('-'); }
  function docCfg(s) {
    if (!s) return suaCfg();
    var p = String(s).split('-').map(function (x) { return x.split('.').map(Number); });
    return suaCfg({ b1: p[0], b2: p[1], b3: p[2] });
  }
  function tich(a) { return a.reduce(function (x, y) { return x * y; }, 1); }
  function moiKhoa(a) { // mọi tổ hợp, theo thứ tự từ điển: "0-0", "0-1", ...
    var out = [[]];
    a.forEach(function (n) { var nx = []; out.forEach(function (p) { for (var i = 0; i < n; i++) nx.push(p.concat(i)); }); out = nx; });
    return out.map(function (p) { return p.join('-'); });
  }
  function nhan(bai, cfg, cat, i) { // nhãn ngắn của 1 lựa chọn
    if (bai === 'b1') return MAU[i][2];
    if (bai === 'b2') {
      if (cfg.b2.join() === '2,2,2') return ['AB', 'CD', 'GH'][cat][i];
      var d = 0; for (var k = 0; k < cat; k++) d += cfg.b2[k];
      return CHU_HOA[d + i];
    }
    var e = 0; for (var j = 0; j < cat; j++) e += cfg.b3[j];
    return CHU_THUONG[e + i];
  }
  function tenDay(bai, cfg, khoa) { // tên đầy đủ để đọc và xuất file
    var p = khoa.split('-').map(Number);
    if (bai === 'b1') return 'Áo ' + MAU[p[0]][1] + ' + Quần ' + MAU[p[1]][1];
    return p.map(function (i, c) { return nhan(bai, cfg, c, i); }).join(bai === 'b2' ? '–' : '→');
  }

  /* ---------- số ngẫu nhiên có hạt giống ---------- */
  function bam(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function ngauNhien(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function chon(r, a) { return a[Math.floor(r() * a.length)]; }
  function tron(r, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- kênh nối cả lớp ---------- */
  function noi(room, onMsg, onStatus) {
    var ten = 'tiet20-' + room;
    var thu = /[?&]thu=1/.test(location.search) || !window.mqtt || location.protocol === 'file:';
    if (thu) {
      var bc = new BroadcastChannel(ten);
      bc.onmessage = function (e) { onMsg(e.data); };
      setTimeout(function () { onStatus('ok'); }, 0);
      return { send: function (p) { bc.postMessage(p); }, kieu: 'thu' };
    }
    // Nối qua 2 máy chủ MQTT công cộng cùng lúc (một máy hỏng thì máy kia vẫn chạy); tin trùng thì bỏ.
    var chuDe = 'jennymath/tiet20/' + room, daNhan = [], ks = [], soOk = 0;
    ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'].forEach(function (u) {
      var c = window.mqtt.connect(u, { clientId: 't20_' + Math.random().toString(36).slice(2, 12), keepalive: 30, reconnectPeriod: 2000, connectTimeout: 8000, clean: true }), ok = false;
      c.on('connect', function () { c.subscribe(chuDe); if (!ok) { ok = true; soOk++; } onStatus('ok'); });
      c.on('close', function () { if (ok) { ok = false; soOk--; } if (soOk <= 0) onStatus('err'); });
      c.on('error', function () { });
      c.on('message', function (t, buf) {
        var m; try { m = JSON.parse(buf.toString()); } catch (e) { return; }
        if (!m || !m._i || m._tu === toi || daNhan.indexOf(m._i) >= 0) return;
        daNhan.push(m._i); if (daNhan.length > 400) daNhan.splice(0, 200);
        onMsg(m);
      });
      ks.push(c);
    });
    var toi = Math.random().toString(36).slice(2, 10), stt = 0;
    return { send: function (p) { p._i = toi + (stt++); p._tu = toi; var s = JSON.stringify(p); ks.forEach(function (c) { if (c.connected) c.publish(chuDe, s); }); }, kieu: 'mang' };
  }

  /* ---------- câu hỏi Đấu trường ---------- */
  var TEN = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Khoa', 'Lan', 'Minh', 'Nga', 'Phúc', 'Quân', 'Vy'];
  var THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  function gt(n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
  function cauSo(r, q, dung, nhieu) { // câu trả lời là số: 1 đáp án đúng + 3 số sai khác nhau, đều dương
    var ds = [];
    nhieu.concat([dung + 1, dung - 1, dung + 2, dung * 2, dung - 2, dung + 3, dung + 5, dung + 10]).forEach(function (w) {
      if (Number.isInteger(w) && w > 0 && w !== dung && ds.indexOf(w) < 0) ds.push(w);
    });
    var o = tron(r, [dung].concat(ds.slice(0, 3)));
    return { q: q, o: o.map(String), a: o.indexOf(dung) };
  }
  function cauChu(r, q, dung, sai) { var o = tron(r, [dung].concat(sai.slice(0, 3))); return { q: q, o: o, a: o.indexOf(dung) }; }
  function demSo(tap, L, khac, chan) { // đếm thật: duyệt mọi số có L chữ số
    var d = 0;
    for (var n = Math.pow(10, L - 1); n < Math.pow(10, L); n++) {
      var s = String(n), ok = true;
      for (var i = 0; i < L; i++) { if (tap.indexOf(+s[i]) < 0) ok = false; if (khac && s.indexOf(s[i]) !== i) ok = false; }
      if (ok && chan && n % 2) ok = false;
      if (ok) d++;
    }
    return d;
  }
  function demCo(k, s) { // tô s sọc bằng k màu, hai sọc cạnh nhau khác màu
    var d = 0, tong = Math.pow(k, s);
    for (var x = 0; x < tong; x++) { var y = x, tr = -1, ok = true; for (var i = 0; i < s; i++) { var c = y % k; y = Math.floor(y / k); if (c === tr) ok = false; tr = c; } if (ok) d++; }
    return d;
  }
  var DANG = {
    bo: function (r) {
      var a = ri(r, 2, 5), b = ri(r, 2, 5), ba = r() < .4, c = ri(r, 2, 3), n = chon(r, TEN);
      var kieu = chon(r, [['cái áo', 'cái quần', 'cái mũ', 'một bộ gồm 1 áo, 1 quần', ' và 1 mũ'], ['món chính', 'món tráng miệng', 'loại nước', 'một suất gồm 1 món chính, 1 món tráng miệng', ' và 1 loại nước']]);
      var q = (kieu[0] === 'cái áo' ? 'Bạn ' + n + ' có ' : 'Quán ăn có ') + a + ' ' + kieu[0] + (ba ? ', ' : ' và ') + b + ' ' + kieu[1] + (ba ? ' và ' + c + ' ' + kieu[2] : '') + '. Có bao nhiêu cách chọn ' + kieu[3] + (ba ? kieu[4] : '') + '?';
      return ba ? cauSo(r, q, a * b * c, [a + b + c, a * b + c, a * b]) : cauSo(r, q, a * b, [a + b, a * b + a, a * b - b]);
    },
    duong: function (r) {
      var m = ri(r, 2, 5), n = ri(r, 2, 5), k = ri(r, 0, 2), p = ri(r, 2, 3), t = ri(r, 1, 3);
      if (k === 1) return cauSo(r, 'Từ A đến B có ' + m + ' con đường, từ B đến C có ' + n + ' con đường, từ C đến D có ' + p + ' con đường. Có bao nhiêu cách đi từ A đến D (qua B rồi qua C)?', m * n * p, [m + n + p, m * n + p, m * n]);
      if (k === 2) return cauSo(r, 'Từ A đến B có ' + m + ' con đường, từ B đến C có ' + n + ' con đường. Ngoài ra có ' + t + ' con đường đi thẳng từ A đến C, không qua B. Có bao nhiêu cách đi từ A đến C?', m * n + t, [m * n, m + n + t, m * n * t]);
      return cauSo(r, 'Từ nhà đến hiệu sách có ' + m + ' con đường, từ hiệu sách đến trường có ' + n + ' con đường. Có bao nhiêu cách đi từ nhà đến trường, qua hiệu sách?', m * n, [m + n, m * n - 1, m * n + n]);
    },
    so: function (r) {
      for (; ;) {
        var k = ri(r, 3, 4), tap = tron(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k).sort(), L = ri(r, 2, 3), khac = r() < .6, chan = r() < .3;
        var d = demSo(tap, L, khac, chan);
        if (d < 2) continue;
        var q = 'Từ các chữ số ' + tap.join(', ') + ' lập được bao nhiêu số ' + (chan ? 'chẵn ' : '') + 'có ' + L + ' chữ số' + (khac ? ' khác nhau?' : '? (Chữ số được phép lặp lại.)');
        return cauSo(r, q, d, [Math.pow(k, L), demSo(tap, L, !khac, chan), demSo(tap, L, khac, !chan), k * L, d + k]);
      }
    },
    hang: function (r) {
      var n = ri(r, 3, 5);
      return cauSo(r, 'Có bao nhiêu cách xếp ' + n + ' bạn thành một hàng dọc?', gt(n), [n * n, n * (n - 1), gt(n) / 2, gt(n) * 2]);
    },
    chu: function (r) {
      var w = chon(r, ['NGA', 'HOA', 'TÊT', 'MINH', 'LINH', 'XANH', 'ANNA', 'NHANH']).split(''), dem = {}, m = 1;
      w.forEach(function (c) { dem[c] = (dem[c] || 0) + 1; });
      Object.keys(dem).forEach(function (c) { m *= gt(dem[c]); });
      var n = w.length, dung = gt(n) / m;
      return cauSo(r, 'Có ' + n + ' thẻ chữ: ' + w.join(', ') + '. Xếp cả ' + n + ' thẻ thành một hàng thì được bao nhiêu dãy chữ khác nhau?', dung, [gt(n), n * n, gt(n) / 2, n * (n - 1), dung * 2]);
    },
    tay: function (r) {
      var k = ri(r, 0, 2), n = ri(r, 4, 8), d = chon(r, [8, 16, 32]);
      if (k === 0) return cauSo(r, n + ' bạn gặp nhau, hai bạn bất kì bắt tay nhau đúng 1 lần. Có tất cả bao nhiêu cái bắt tay?', n * (n - 1) / 2, [n * (n - 1), n * n, 2 * n]);
      if (k === 1) return cauSo(r, 'Giải bóng đá có ' + n + ' đội, hai đội bất kì gặp nhau đúng 1 trận. Giải có tất cả bao nhiêu trận?', n * (n - 1) / 2, [n * (n - 1), n * n, 2 * n]);
      return cauSo(r, 'Có ' + d + ' đội đấu loại trực tiếp: mỗi trận đội thua bị loại, đấu đến khi còn 1 đội vô địch. Có tất cả bao nhiêu trận?', d - 1, [d, d / 2, d + 1]);
    },
    ga: function (r) {
      var g = ri(r, 2, 9), c = ri(r, 2, 9);
      return cauSo(r, 'Trong sân có gà và chó, tổng cộng ' + (g + c) + ' con và ' + (2 * g + 4 * c) + ' cái chân. Hỏi có bao nhiêu con gà?', g, [c, g + 1, g - 1, g + c]);
    },
    day: function (r) {
      var k = ri(r, 0, 3), a = ri(r, 1, 9), d = ri(r, 2, 7), s = [], i;
      if (k === 0) { for (i = 0; i < 5; i++) s.push(a + d * i); }
      else if (k === 1) { var q = chon(r, [2, 3]); for (i = 0; i < 5; i++) s.push(a * Math.pow(q, i)); }
      else if (k === 2) { var b = ri(r, 1, 6); for (i = 0; i < 5; i++) s.push((b + i) * (b + i)); }
      else { s = [a]; for (i = 1; i < 6; i++) s.push(s[i - 1] + i); }
      var dung = s.pop();
      return cauSo(r, 'Tìm số tiếp theo của dãy: ' + s.join(', ') + ', …', dung, [dung + 1, dung - 1, dung + d, s[s.length - 1] + 1]);
    },
    co: function (r) {
      var k = ri(r, 2, 4), s = ri(r, 2, 3), dung = demCo(k, s);
      return cauSo(r, 'Lá cờ có ' + s + ' sọc. Mỗi sọc tô 1 màu, chọn trong ' + k + ' màu, hai sọc cạnh nhau phải khác màu. Có bao nhiêu cách tô?', dung, [Math.pow(k, s), k * s, gt(k), dung + k]);
    },
    xucxac: function (r) {
      var v = chon(r, [
        ['Gieo 1 con xúc xắc và tung 1 đồng xu. Có bao nhiêu kết quả khác nhau có thể xảy ra?', 12, [8, 6, 36]],
        ['Tung 3 đồng xu khác loại, mỗi đồng ra sấp hoặc ngửa. Có bao nhiêu kết quả khác nhau?', 8, [6, 3, 9]],
        ['Gieo 2 con xúc xắc, một đỏ và một xanh. Có bao nhiêu kết quả khác nhau?', 36, [12, 24, 30]],
        ['Mã khoá vali gồm 2 chữ số, mỗi chữ số từ 0 đến 9. Có bao nhiêu mã khác nhau?', 100, [20, 90, 99]],
        ['Mã khoá vali gồm 3 chữ số, mỗi chữ số từ 0 đến 9. Có bao nhiêu mã khác nhau?', 1000, [30, 900, 999]],
        ['Mật mã gồm 1 chữ cái (A, B, C hoặc D) đứng trước và 1 chữ số (từ 0 đến 9) đứng sau. Có bao nhiêu mật mã?', 40, [14, 36, 49]],
        ['Có 3 công tắc đèn, mỗi cái bật hoặc tắt. Có bao nhiêu trạng thái khác nhau của cả 3 công tắc?', 8, [6, 3, 9]]
      ]);
      return cauSo(r, v[0], v[1], v[2]);
    },
    cao: function (r) {
      var t = tron(r, TEN).slice(0, 4), cap = tron(r, [[0, 1], [1, 2], [2, 3]]), nhat = r() < .5;
      var q = cap.map(function (p) { return t[p[0]] + ' cao hơn ' + t[p[1]] + '.'; }).join(' ') + ' Ai ' + (nhat ? 'cao' : 'thấp') + ' nhất?';
      var dung = nhat ? t[0] : t[3];
      return cauChu(r, q, dung, tron(r, t.filter(function (x) { return x !== dung; })));
    },
    thu: function (r) {
      if (r() < .15) return cauChu(r, 'Ngày 31/12/2026 là thứ Năm. Vậy ngày 8/1/2027 là thứ mấy?', 'Thứ Sáu', ['Thứ Năm', 'Thứ Bảy', 'Thứ Tư']);
      var h = ri(r, 0, 6), n = chon(r, [10, 15, 20, 30, 45, 100]), dung = THU[(h + n) % 7];
      return cauChu(r, 'Hôm nay là ' + THU[h].toLowerCase() + '. ' + n + ' ngày nữa là thứ mấy?', dung, tron(r, THU.filter(function (x) { return x !== dung; })));
    },
    tat: function (r) {
      var k = ri(r, 2, 4), m = ['đỏ', 'xanh', 'vàng', 'trắng'].slice(0, k);
      return cauSo(r, 'Ngăn kéo tối có rất nhiều chiếc tất, gồm ' + k + ' màu: ' + m.join(', ') + '. Không nhìn, cần lấy ít nhất mấy chiếc để chắc chắn có 2 chiếc cùng màu?', k + 1, [k, 2 * k, 2, k + 2]);
    },
    cua: function (r) {
      var k = ri(r, 0, 1), n = ri(r, 3, 8), t = ri(r, 2, 5), d = chon(r, [2, 3, 4, 5]), kh = ri(r, 4, 10);
      if (k === 0) return cauSo(r, 'Bác thợ cưa một khúc gỗ thành ' + n + ' đoạn. Mỗi lần cưa mất ' + t + ' phút. Bác cưa xong trong bao nhiêu phút?', (n - 1) * t, [n * t, (n + 1) * t, n + t]);
      return cauSo(r, 'Trồng cây dọc một đoạn đường dài ' + d * kh + ' m, cây cách cây ' + d + ' m, trồng ở cả hai đầu đường. Cần bao nhiêu cây?', kh + 1, [kh, kh - 1, kh + 2]);
    },
    tuoi: function (r) {
      var a = ri(r, 10, 15), b = ri(r, 4, 9);
      return cauSo(r, 'Năm nay anh ' + a + ' tuổi, em ' + b + ' tuổi. Khi em ' + a + ' tuổi thì anh bao nhiêu tuổi?', 2 * a - b, [a + b, 2 * a, 2 * a - b + 1, a + 1]);
    },
    hop: function (r) {
      return cauChu(r, 'Có 3 hộp, chỉ 1 hộp có kẹo. Hộp 1 ghi: “Kẹo ở đây”. Hộp 2 ghi: “Kẹo không ở đây”. Hộp 3 ghi: “Kẹo không ở hộp 1”. Chỉ có đúng 1 câu ghi là thật. Kẹo ở hộp nào?', 'Hộp 2', ['Hộp 1', 'Hộp 3', 'Không biết được']);
    }
  };
  // Dạng gắn với bài học (quy tắc nhân, liệt kê) xuất hiện nhiều hơn.
  var TI_LE = ['bo', 'bo', 'duong', 'duong', 'so', 'so', 'hang', 'chu', 'tay', 'ga', 'day', 'co', 'xucxac', 'xucxac', 'cao', 'thu', 'tat', 'cua', 'tuoi', 'hop'];
  function taoBoCau(seed) { // trả về hàm lấy câu tiếp theo; không ra 2 câu cùng dạng liền nhau
    var r = ngauNhien(seed), truoc = '', daHop = false;
    return function () {
      for (; ;) {
        var d = chon(r, TI_LE);
        if (d === truoc || (d === 'hop' && daHop)) continue;
        truoc = d; if (d === 'hop') daHop = true;
        var c = DANG[d](r); c.d = d; return c;
      }
    };
  }

  /* ---------- pháo hoa cuối giờ ---------- */
  function phaoHoa(giay) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var cv = document.createElement('canvas'); cv.className = 'phao'; document.body.appendChild(cv);
    var cx = cv.getContext('2d'), hat = [], t0 = performance.now(), cuoi = 0;
    function co() { cv.width = innerWidth; cv.height = innerHeight; } co();
    var mau = ['#FF6B57', '#FFC93C', '#2DBE8C', '#2F7DE1', '#8E5BD9', '#FF8A3D'];
    (function ve(t) {
      if (t - cuoi > 420 && t - t0 < giay * 1000) { // mỗi 0,42 giây nổ 1 quả (không nhấp nháy nhanh)
        cuoi = t; var x = Math.random() * cv.width, y = cv.height * (.15 + Math.random() * .4), m = mau[Math.floor(Math.random() * mau.length)];
        for (var i = 0; i < 36; i++) { var g = Math.PI * 2 * i / 36, v = 2 + Math.random() * 3; hat.push({ x: x, y: y, vx: Math.cos(g) * v, vy: Math.sin(g) * v, s: 1, m: m }); }
      }
      cx.clearRect(0, 0, cv.width, cv.height);
      hat = hat.filter(function (h) { return h.s > .03; });
      hat.forEach(function (h) { h.x += h.vx; h.y += h.vy; h.vy += .04; h.s *= .975; cx.globalAlpha = h.s; cx.fillStyle = h.m; cx.beginPath(); cx.arc(h.x, h.y, 3, 0, 7); cx.fill(); });
      if (t - t0 < giay * 1000 || hat.length) requestAnimationFrame(ve); else cv.remove();
    })(t0);
  }
  function thoat(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  window.T20 = { MAU: MAU, LOAI: LOAI, MAC_DINH: MAC_DINH, suaCfg: suaCfg, chuoiCfg: chuoiCfg, docCfg: docCfg, tich: tich, moiKhoa: moiKhoa, nhan: nhan, tenDay: tenDay,
    bam: bam, ngauNhien: ngauNhien, tron: tron, noi: noi, taoBoCau: taoBoCau, DANG: DANG, phaoHoa: phaoHoa, thoat: thoat };
})();
