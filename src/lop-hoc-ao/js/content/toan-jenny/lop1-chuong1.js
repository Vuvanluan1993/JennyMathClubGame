/* Toán Jenny · Lớp 1 · Chương 1. Quan sát, so sánh, quy luật (Tuần 1–4)
   Nguồn: sách Clb lớp 1, bản 2 (theo sách Nga) — Lop1.1.md + Lop1LG.1.md. Giữ số liệu và ý của sách;
   hình vẽ lại bằng hình pixel của app ("gạch/trắng" trong sách in đen trắng → màu đỏ/vàng trên app;
   con vật, đồ vật thay bằng hình có sẵn). Mỗi ý a, b, c là một câu. */
(function(){
const S=tjS,Sh=tjSh,R=tjRow,rep=tjRep;
const CH='Chương 1. Quan sát, so sánh, quy luật',CHE='Chapter 1. Observing, comparing, patterns';
const T=t=>`<span class="tjtxt">${t}</span>`;
const sz=(n,z)=>S(n,z);
const rot=(h,d)=>`<span style="display:inline-block;transform:rotate(${d}deg)">${h}</span>`;
const flipS=(n,z)=>`<span class="tjs tjflip">${spr(n,z||36)}</span>`;

/* ======================= TUẦN 1 · NHIỀU HƠN, ÍT HƠN, BẰNG NHAU ======================= */
const W1={id:'tj1w01',grade:1,week:1,chap:CH,chapEn:CHE,kind:'NC',title:'Nhiều hơn, ít hơn, bằng nhau',titleEn:'More, fewer, the same',
 goal:'so sánh hai nhóm bằng cách nối từng đôi, không cần đếm',
 know:[{t:'Nhiều hơn, ít hơn, bằng nhau',h:'<p>• Nối từng đôi một. Nhóm nào còn <b>thừa</b> ra là nhóm <b>nhiều hơn</b>. Không thừa là <b>bằng nhau</b>.</p><p>• Hàng dài hơn chưa chắc nhiều hơn. Phải nối đôi mới biết.</p>',
   say:'Nối từng đôi một. Nhóm nào còn thừa ra là nhóm nhiều hơn. Không thừa là bằng nhau. Hàng dài hơn chưa chắc nhiều hơn, phải nối đôi mới biết.'}],
 vd:[
  {title:'Ghép đôi: nhóm nào còn thừa thì nhiều hơn',
   steps:[{w:'q',t:'a, Bạn gà con nào cũng có tổ không?<br>b, Mèo nhiều hơn hay cá nhiều hơn?',p:tjPair('chick',5,'nestS',5,false,24)+'<div style="height:8px"></div>'+tjPair('cat',4,'fish',3,false)},
    {w:'j',t:'Đếm gà, rồi đếm tổ nhé!'},
    {w:'n',t:'Chưa cần đếm. Nối từng đôi!'},
    {w:'p',t:'Mỗi bạn gà nối với <b>một</b> cái tổ: không thừa. Gà và tổ <b>bằng nhau</b>.',p:tjPair('chick',5,'nestS',5,true,24)},
    {w:'p',t:'Mỗi con cá nối với <b>một</b> chú mèo: <b>thừa</b> 1 chú mèo.',p:tjPair('cat',4,'fish',3,true)},
    {w:'jh',t:'Một chú mèo chưa có cá! Nhóm nào còn thừa khi nối đôi là nhóm nhiều hơn.'}],
   check:tjO('1.1',{q:'Mèo nhiều hơn hay cá nhiều hơn?',pic:tjPair('cat',4,'fish',3,true),opts:[T('Mèo'),T('Cá'),T('Bằng nhau')],a:0,cols:3,sol:'Nối mỗi con cá với một chú mèo thì thừa 1 chú mèo. Mèo nhiều hơn cá.'})},
  {title:'Hàng dài hơn chưa chắc nhiều hơn',
   steps:[{w:'q',t:'Chim sẻ đậu ở dây trên. Hải âu đậu ở dây dưới. Chim nào nhiều hơn?',p:R(rep(S('birdA',26),6),'flat')+R(rep(S('gullA',30),5),'wide flat')},
    {w:'j',t:'Hàng hải âu dài hơn. Hải âu nhiều hơn!'},
    {w:'n',t:'Chắc chưa? Nối từng đôi xem!'},
    {w:'p',t:'Nối mỗi con hải âu với một chú chim sẻ: còn thừa 1 chú chim sẻ.',p:tjPair('birdA',6,'gullA',5,true,28)},
    {w:'jh',t:'Hàng hải âu dài hơn vì các bạn đậu thưa. Chim sẻ mới nhiều hơn!'}],
   check:tjO('1.2',{q:'Chim nào nhiều hơn?',pic:R(rep(S('birdA',26),6),'flat')+R(rep(S('gullA',30),5),'wide flat'),opts:[T('Chim sẻ'),T('Hải âu'),T('Bằng nhau')],a:0,cols:3,sol:'Nối từng đôi thì thừa 1 chú chim sẻ. Chim sẻ nhiều hơn. Hàng hải âu dài hơn chỉ vì các bạn đậu thưa.'})},
  {title:'Thêm hoặc bớt để bằng nhau',
   steps:[{w:'q',t:'Jenny có 6 quả bóng, Nam có 4 quả bóng. Em vẽ thêm hoặc gạch bớt bóng để hai bạn có số bóng bằng nhau.',p:tjPair('ball',6,'ball',4,false)},
    {w:'n',t:'Nối đôi trước đã: bóng của Jenny thừa 2 quả.',p:tjPair('ball',6,'ball',4,true)},
    {w:'jh',t:'Vậy tớ cho Nam thêm 2 quả: hai bạn đều có 6 quả!'},
    {w:'n',t:'Hoặc gạch bớt 2 quả của Jenny: hai bạn đều có 4 quả.'},
    {w:'t',t:'Có hai cách: vẽ thêm 2 quả cho Nam (đều có 6 quả), hoặc gạch bớt 2 quả của Jenny (đều có 4 quả). Gạch 1 quả của Jenny và vẽ thêm 1 quả cho Nam cũng được (đều có 5 quả).'}],
   check:tjO('1.3',{q:'Nam cần thêm mấy quả bóng để bằng Jenny?',pic:tjPair('ball',6,'ball',4,true),opts:['1','2','3'],a:1,big:1,cols:3,sol:'Nối đôi thì bóng của Jenny thừa 2 quả. Nam cần thêm 2 quả.'})}],
 lv:[
  [tjO('1.4a',{q:'Nối từng đôi. Nhóm nào nhiều hơn?',pic:tjPair('apple',5,'carrot',3,false),opts:[T('Táo'),T('Cà rốt'),T('Bằng nhau')],a:0,cols:3,sol:'Nối mỗi củ cà rốt với một quả táo thì thừa 2 quả táo. Táo nhiều hơn.'}),
   tjO('1.4b',{q:'Nối từng đôi. Nhóm nào nhiều hơn?',pic:tjPair('flower',4,'egg',4,false),opts:[T('Hoa'),T('Trứng'),T('Bằng nhau')],a:2,cols:3,sol:'Nối mỗi quả trứng với một bông hoa thì không thừa. Hai nhóm bằng nhau.'}),
   tjO('1.5',{q:'Nối mỗi cái tổ với một bạn gà con. Có mấy bạn gà con không có tổ?',pic:tjPair('chick',6,'nestS',4,false,24),opts:['1','2','3'],a:1,big:1,cols:3,sol:'Nối mỗi tổ với một bạn gà thì còn thừa 2 bạn gà. Không phải bạn gà nào cũng có tổ.'}),
   tjQ('1.6a',{q:'Xếp các cây từ <b>cao nhất</b> đến <b>thấp nhất</b>.',say:'Chạm lần lượt các cây, từ cây cao nhất đến cây thấp nhất.',opts:[sz('palm',40),sz('palm',64),sz('palm',28),sz('palm',52)],a:[1,3,0,2],sol:'Cây cao nhất ghi số 1, cây thấp nhất ghi số 4.'}),
   tjO('1.6b',{q:'Con sâu nào dài nhất?',say:'Có ba con sâu. Con sâu nào dài nhất?',pic:tjBar(120,'1')+tjBar(60,'2')+tjBar(90,'3'),opts:[T('Sâu 1'),T('Sâu 2'),T('Sâu 3')],a:0,cols:3,sol:'Sâu 1 dài nhất, sâu 2 ngắn nhất.'}),
   tjO('1.6c',{q:'Nối vật to với vật nhỏ cùng loại. Ô tô to đi cùng vật nhỏ nào?',pic:R([sz('car',64)]),opts:[sz('cat',28),sz('car',28),sz('fish',28)],a:1,cols:3,sol:'Ô tô to đi cùng ô tô nhỏ: hai vật cùng loại, chỉ khác to – nhỏ.'})],
  [tjB('1.7a',{q:'Thêm hình tròn cho <b>bằng</b> số hình vuông.',say:'Em bấm Thêm hoặc Bớt để số hình tròn bằng số hình vuông.',pic:R(rep(Sh('sq','b',30),5)),obj:'sh_ci_r',start:0,a:5,sol:'Có 5 hình vuông. Vẽ 5 hình tròn: nối mỗi hình tròn với một hình vuông, không thừa.'}),
   tjO('1.7b',{q:'Có 6 hình tam giác. Nhóm hình chữ nhật nào <b>ít hơn</b> số hình tam giác?',pic:R(rep(Sh('tr','g',28),6)),opts:[R(rep(Sh('rc','a',20),7),'flat'),R(rep(Sh('rc','a',20),6),'flat'),R(rep(Sh('rc','a',20),4),'flat')],a:2,cols:1,sol:'4 hình chữ nhật: khi nối đôi với 6 hình tam giác thì còn thừa hình tam giác. Vẽ 1, 2, 3, 4 hoặc 5 hình chữ nhật đều đúng.'}),
   tjO('1.8',{q:'Có 8 hình tròn. Em vẽ lại thành hai hàng có số hình bằng nhau. Mỗi hàng có mấy hình?',pic:R(rep(Sh('ci','b',26),8)),opts:['3','4','5'],a:1,big:1,cols:3,sol:'Lần lượt vẽ một hình ở hàng trên, một hình ở hàng dưới: mỗi hàng 4 hình.'}),
   tjO('1.9',{q:'Cắt mỗi hình vuông đỏ thành hai hình tam giác. Sau khi cắt, hình nào nhiều hơn?',say:'Có 4 hình vuông đỏ và 4 hình vuông vàng. Cắt mỗi hình vuông đỏ thành hai hình tam giác. Sau khi cắt, hình vuông nhiều hơn hay hình tam giác nhiều hơn?',pic:R([...rep(Sh('sq','r',30),4),...rep(Sh('sq','a',30),4)]),opts:[T('Hình vuông'),T('Hình tam giác'),T('Bằng nhau')],a:1,cols:1,sol:'4 hình vuông đỏ cắt ra 8 hình tam giác. Còn lại 4 hình vuông vàng. Nối đôi thì thừa tam giác: hình tam giác nhiều hơn.'})],
  [tjO('1.10a',{q:'Mỗi cái tháp ghép từ 1 hình tam giác, 1 hình vuông và 1 hình chữ nhật. Ghép được mấy cái tháp?',say:'Mỗi cái tháp ghép từ một hình tam giác, một hình vuông và một hình chữ nhật. Với các mảnh này, ghép được mấy cái tháp?',pic:R([...rep(Sh('tr','g',26),4)])+R([...rep(Sh('sq','b',26),5)])+R([...rep(Sh('rc','a',26),3)]),opts:['3','4','5'],a:0,big:1,cols:3,sol:'Mỗi lần ghép một tháp, gạch một tam giác, một vuông, một chữ nhật. Lần thứ ba thì hết hình chữ nhật: ghép được 3 tháp, thừa 1 tam giác và 2 hình vuông.'}),
   tjO('1.10b',{q:'Tháp nhiều hơn hay hình chữ nhật nhiều hơn?',pic:R([...rep(Sh('rc','a',26),3)]),opts:[T('Tháp'),T('Hình chữ nhật'),T('Bằng nhau')],a:2,cols:1,sol:'Mỗi tháp dùng đúng một hình chữ nhật, nên số tháp bằng số hình chữ nhật.'})]]};

/* ======================= TUẦN 2 · VỊ TRÍ VÀ ĐỊNH HƯỚNG ======================= */
const LINE=['cat','pdog','chick','birdA','frog'],LN=['mèo','chó','gà con','chim','ếch'];
const lineP=R(LINE.map(n=>S(n,40)),'wide');
const g2=(h,cls)=>`<div class="tjbox" style="display:flex;flex-direction:column;align-items:center;gap:4px">${h}</div>`;
const W2={id:'tj1w02',grade:1,week:2,chap:CH,chapEn:CHE,kind:'TD',title:'Vị trí và định hướng',titleEn:'Position and direction',
 goal:'nhận biết trên – dưới, phải – trái, ở giữa; đi theo mũi tên trên lưới ô',
 know:[{t:'Vị trí',h:'<p>• Bên phải, bên trái là phía <b>tay phải</b>, <b>tay trái</b> của em khi em nhìn tranh.</p><p>• Khi đi trên đường, bên trái là phía tay trái của <b>người đang đi</b>.</p>',
   say:'Bên phải, bên trái là phía tay phải, tay trái của em khi em nhìn tranh. Khi đi trên đường, bên trái là phía tay trái của người đang đi.'}],
 vd:[
  {title:'Bên phải, bên trái, ở giữa',
   steps:[{w:'q',t:'Các bạn đứng thành một hàng.<br>a, Bạn nào đứng ngay bên phải gà con?<br>b, Bạn nào đứng ngay bên trái chó?<br>c, Bạn nào đứng ở giữa hàng?',p:lineP},
    {w:'j',t:'Bên phải là phía nào nhỉ?'},
    {w:'n',t:'Giơ tay phải lên. Bên phải là phía tay phải của em khi nhìn tranh.'},
    {w:'t',t:'Từ trái sang phải: mèo, chó, gà con, chim, ếch. a, Ngay bên phải gà con là chim. b, Ngay bên trái chó là mèo. c, Gà con ở giữa: bên trái có 2 bạn, bên phải có 2 bạn.'}],
   check:tjO('2.1',{q:'Bạn nào đứng ngay bên phải gà con?',pic:lineP,opts:[S('pdog',36),S('birdA',36),S('frog',36)],a:1,cols:3,sol:'Từ trái sang phải: mèo, chó, gà con, chim, ếch. Ngay bên phải gà con là chim.'})},
  {title:'Bên trái, bên phải hình tròn',
   steps:[{w:'q',t:'Gạch chéo các hình tam giác ở bên trái hình tròn. Khoanh các hình tam giác ở bên phải hình tròn.',p:R([Sh('tr','g',28),Sh('tr','g',28),Sh('ci','r',30),Sh('sq','b',28),Sh('tr','g',28),Sh('tr','g',28),Sh('tr','g',28)])},
    {w:'j',t:'Bên phải hình tròn có 4 hình tam giác!'},
    {w:'n',t:'Nhìn kĩ: hình ngay sau hình tròn có 4 cạnh. Đó là hình vuông, không phải tam giác.'},
    {w:'t',t:'Bên trái hình tròn có 2 hình tam giác: gạch chéo 2 hình đó. Bên phải hình tròn có 3 hình tam giác: khoanh 3 hình đó.'}],
   check:tjO('2.2',{q:'Bên phải hình tròn có mấy hình tam giác?',pic:R([Sh('tr','g',28),Sh('tr','g',28),Sh('ci','r',30),Sh('sq','b',28),Sh('tr','g',28),Sh('tr','g',28),Sh('tr','g',28)]),opts:['2','3','4'],a:1,big:1,cols:3,sol:'Bên phải hình tròn có 3 hình tam giác. Hình 4 cạnh là hình vuông.'})},
  {title:'Vẽ theo lời cô đọc',
   steps:[{w:'q',t:'Hình vuông đã vẽ sẵn. Em vẽ tiếp: bên phải hình vuông, vẽ một hình tam giác. Bên phải hình tam giác, vẽ một hình tròn. Vẽ một hình chữ nhật sao cho hình vuông ở bên phải nó.',p:R([Sh('sq','b',34)])},
    {w:'jh',t:'Tam giác bên phải hình vuông, tròn bên phải tam giác.',p:R([Sh('sq','b',34),Sh('tr','g',34),Sh('ci','r',34)])},
    {w:'j',t:'Còn hình chữ nhật thì vẽ bên phải hình vuông?'},
    {w:'n',t:'Không! Hình vuông ở bên phải hình chữ nhật, nên hình chữ nhật đứng bên trái hình vuông.'},
    {w:'t',t:'Từ trái sang phải: hình chữ nhật, hình vuông, hình tam giác, hình tròn.',p:R([Sh('rc','a',34),Sh('sq','b',34),Sh('tr','g',34),Sh('ci','r',34)])}],
   check:tjO('2.3',{q:'Hàng nào vẽ đúng lời cô đọc?',say:'Bên phải hình vuông là hình tam giác. Bên phải hình tam giác là hình tròn. Hình vuông ở bên phải hình chữ nhật. Hàng nào vẽ đúng?',opts:[R([Sh('sq','b',26),Sh('rc','a',26),Sh('tr','g',26),Sh('ci','r',26)],'flat'),R([Sh('rc','a',26),Sh('sq','b',26),Sh('tr','g',26),Sh('ci','r',26)],'flat'),R([Sh('sq','b',26),Sh('tr','g',26),Sh('ci','r',26),Sh('rc','a',26)],'flat')],a:1,cols:1,sol:'Hình vuông ở bên phải hình chữ nhật, nên hình chữ nhật đứng đầu: chữ nhật, vuông, tam giác, tròn.'})}],
 lv:[
  [...(()=>{const tree=tjGrid(3,3,{'1,2':S('apple',30),'1,1':S('palm',38),'0,1':S('car',30),'2,1':S('flower',30),'1,0':S('ball',28)},'plain');
   return[tjO('2.4a',{q:'Cây thần kì. Vật nào ở <b>trên cao</b>?',pic:tree,opts:[S('apple',34),S('car',34),S('ball',34)],a:0,cols:3,sol:'Quả táo ở trên cao. Quả bóng ở dưới gốc cây.'}),
    tjO('2.4b',{q:'Vật nào ở <b>bên trái</b> thân cây?',pic:tree,opts:[S('flower',34),S('car',34),S('apple',34)],a:1,cols:3,sol:'Ô tô ở bên trái thân cây, bông hoa ở bên phải.'}),
    tjO('2.4c',{q:'Vật nào ở <b>bên phải</b> thân cây?',pic:tree,opts:[S('car',34),S('ball',34),S('flower',34)],a:2,cols:3,sol:'Bông hoa ở bên phải thân cây.'})]})(),
  tjO('2.5',{q:'Quả táo ở <b>dưới</b> cây. Tranh nào đúng?',opts:[g2(S('apple',26)+S('palm',40)),g2(S('palm',40)+S('apple',26)),R([S('palm',40),S('apple',26)],'flat')],a:1,cols:3,sol:'Quả táo ở dưới cây: cây ở trên, táo ở dưới.'}),
  tjO('2.6a',{q:'Con cá nào đang bơi sang <b>trái</b>?',say:'Đầu cá ở phía nào thì cá bơi về phía đó. Con cá nào đang bơi sang trái?',opts:[S('fish',44),flipS('fish',44)],a:0,cols:2,sol:'Cá bơi sang trái thì đầu (mắt) ở bên trái, đuôi ở bên phải.'}),
  tjO('2.6b',{q:'Con cá nào đang bơi sang <b>phải</b>?',opts:[S('fish',44),flipS('fish',44)],a:1,cols:2,sol:'Cá bơi sang phải thì đầu (mắt) ở bên phải, đuôi ở bên trái.'})],
  [tjO('2.7',{q:'Tranh nào đúng: quả bóng ở <b>dưới</b> cái hộp, con mèo ở <b>bên trái</b> cái hộp?',opts:[tjGrid(3,2,{'1,1':S('crateS',30),'1,0':S('ball',24),'0,1':S('cat',30)},'plain'),tjGrid(3,2,{'1,1':S('crateS',30),'1,0':S('ball',24),'2,1':S('cat',30)},'plain'),tjGrid(3,2,{'1,0':S('crateS',30),'1,1':S('ball',24),'0,0':S('cat',30)},'plain')],a:0,cols:1,sol:'Quả bóng ở dưới hộp, con mèo ở phía tay trái của cái hộp khi em nhìn tranh.'}),
   tjO('2.8',{q:'Ếch đi theo mũi tên: → → ↑ ↑ (mỗi mũi tên đi một ô). Ếch đến ô có vật nào?',say:'Ếch đi sang phải hai ô, rồi đi lên hai ô. Ếch đến ô có vật nào?',pic:tjGrid(4,4,{'0,0':S('frog',30),'2,2':S('apple',28),'3,2':S('carrot',28),'2,3':S('flower',28),'0,2':S('egg',26)}),opts:[S('apple',34),S('carrot',34),S('flower',34)],a:0,cols:3,sol:'Đi → → (sang phải 2 ô) rồi ↑ ↑ (lên 2 ô): ếch đến ô có quả táo.'}),
   tjO('2.9',{q:'Ếch muốn đến chỗ cà rốt, không đi vào ô có đá. Đường ngắn nhất là đường nào?',pic:tjGrid(3,2,{'0,0':S('frog',30),'1,0':S('rock',28),'2,1':S('carrot',30)}),opts:[T('↑ → →'),T('→ ↑ →'),T('→ → ↑')],a:0,cols:1,sol:'Đường ngắn nhất có 3 bước: ↑ → →. Hai đường kia đi vào ô có đá ngay bước đầu.'})],
  [tjO('2.10a',{q:'Nam đi từ nhà mình (bên trái) sang nhà Jenny (bên phải). Bên <b>trái</b> của Nam là phía nào của tranh?',say:'Nam đi từ trái sang phải. Bên trái của Nam là phía trên hay phía dưới của tranh?',pic:R([S('boy',40),T('→ → →'),S('jenny',40)],'flat'),opts:[T('Phía trên'),T('Phía dưới')],a:0,cols:2,sol:'Nam đi từ trái sang phải, mặt hướng sang phải: tay trái của Nam ở phía trên, tay phải ở phía dưới.'}),
   tjO('2.10b',{q:'Mọi cây đều phải ở bên trái Nam, mọi bông hoa ở bên phải Nam. Đường đi nào đúng?',say:'Cây ở bên trái Nam, tức là phía trên đường đi. Bông hoa ở bên phải Nam, tức là phía dưới đường đi. Đường đi nào đúng?',
     opts:[`<div class="tjbox">${R([S('palm',26),S('palm',26),S('palm',26)],'flat')}<div style="border-top:4px dashed #0079C1;margin:4px 0"></div>${R([S('flower',24),S('flower',24),S('flower',24)],'flat')}</div>`,
      `<div class="tjbox">${R([S('flower',24),S('palm',26),S('flower',24)],'flat')}<div style="border-top:4px dashed #0079C1;margin:4px 0"></div>${R([S('palm',26),S('flower',24),S('palm',26)],'flat')}</div>`],a:0,cols:2,sol:'Đường đi lượn ở giữa: cây luôn ở phía trên đường (bên trái Nam), bông hoa luôn ở phía dưới đường (bên phải Nam).'})]]};

/* ======================= TUẦN 3 · QUY LUẬT HÌNH VÀ DÃY LẶP ======================= */
const ci=c=>Sh('ci',c,28),qm='<span class="g1qm">?</span>';
const W3={id:'tj1w03',grade:1,week:3,chap:CH,chapEn:CHE,kind:'TD',title:'Quy luật hình và dãy lặp',titleEn:'Shape patterns and repeating sequences',
 goal:'tìm nhóm hình lặp lại, vẽ tiếp, tìm hình thiếu, hình sai',
 know:[{t:'Quy luật',h:'<p>• Tìm <b>nhóm hình lặp lại</b>. Khoanh từng nhóm, đọc to, rồi vẽ tiếp.</p><p>• Khi hai hình đứng cạnh nhau khác nhau, em nói xem <b>cái gì thay đổi</b>: màu, hình dạng hay to – nhỏ.</p>',
   say:'Tìm nhóm hình lặp lại. Khoanh từng nhóm, đọc to, rồi vẽ tiếp. Khi hai hình cạnh nhau khác nhau, em nói xem cái gì thay đổi: màu, hình dạng hay to nhỏ.'}],
 vd:[
  {title:'Tìm nhóm lặp lại',
   steps:[{w:'q',t:'Tô tiếp các bông hoa cho đúng quy luật.',p:R([ci('r'),ci('r'),ci('a'),ci('r'),ci('r'),ci('a'),qm,qm,qm])},
    {w:'j',t:'Đỏ, vàng, đỏ, vàng… tô xen kẽ là được!'},
    {w:'n',t:'Khoanh từng nhóm rồi đọc to: đỏ – đỏ – vàng, đỏ – đỏ – vàng.'},
    {w:'t',t:'Nhóm lặp lại là: đỏ, đỏ, vàng. Tô tiếp: đỏ, đỏ, vàng. Bông thứ 9 màu vàng.',p:R([ci('r'),ci('r'),ci('a'),ci('r'),ci('r'),ci('a'),ci('r'),ci('r'),ci('a')])}],
   check:tjO('3.1',{q:'Bông hoa thứ 9 màu gì?',pic:R([ci('r'),ci('r'),ci('a'),ci('r'),ci('r'),ci('a'),qm,qm,qm]),opts:[ci('r'),ci('a')],a:1,cols:2,sol:'Nhóm lặp lại: đỏ, đỏ, vàng. Bông thứ 9 là bông cuối của nhóm thứ ba: màu vàng.'})},
  {title:'Hạt bị thiếu',
   steps:[{w:'q',t:'Hạt có dấu ? là hạt nào?',p:R([ci('r'),ci('b'),ci('a'),ci('r'),qm,ci('a'),ci('r'),ci('b'),ci('a')])},
    {w:'j',t:'Hạt bên cạnh là hạt đỏ, chắc là hạt đỏ!'},
    {w:'n',t:'Chia thành từng nhóm 3 hạt: đỏ, xanh, vàng.'},
    {w:'t',t:'Mỗi nhóm là: đỏ, xanh, vàng. Hạt có dấu ? đứng giữa hạt đỏ và hạt vàng, nên là hạt xanh.'}],
   check:tjO('3.2',{q:'Hạt có dấu ? là hạt nào?',pic:R([ci('r'),ci('b'),ci('a'),ci('r'),qm,ci('a'),ci('r'),ci('b'),ci('a')]),opts:[ci('r'),ci('b'),ci('a')],a:1,cols:3,sol:'Nhóm lặp lại: đỏ, xanh, vàng. Hạt ? đứng giữa hạt đỏ và hạt vàng: hạt xanh.'})},
  {title:'Cái gì thay đổi?',
   steps:[{w:'q',t:'Mỗi mũi tên chỉ đổi <b>một</b> điều. Cái gì thay đổi sau mỗi mũi tên?',p:R([Sh('tr','r',30),'→',Sh('tr','a',30),'→',Sh('ci','a',30)])},
    {w:'j',t:'Hình đầu và hình cuối khác nhau hết!'},
    {w:'n',t:'Nhìn từng mũi tên thôi. Mũi tên đầu: vẫn là tam giác, chỉ đổi màu.'},
    {w:'jh',t:'Mũi tên thứ hai: vẫn màu vàng, chỉ đổi hình: tam giác thành hình tròn!'},
    {w:'t',t:'Mũi tên 1: đổi màu, giữ nguyên hình. Mũi tên 2: đổi hình, giữ nguyên màu.'}],
   check:tjO('3.3',{q:'Từ hình 1 sang hình 2, cái gì thay đổi?',pic:R([Sh('tr','r',30),'→',Sh('tr','a',30)]),opts:[T('Màu'),T('Hình dạng'),T('To – nhỏ')],a:0,cols:1,sol:'Vẫn là hình tam giác, cùng cỡ, chỉ đổi từ màu đỏ sang màu vàng.'})}],
 lv:[
  [tjO('3.4',{q:'Hình tiếp theo màu gì?',pic:R([Sh('sq','r',28),Sh('sq','a',28),Sh('sq','r',28),Sh('sq','a',28),Sh('sq','r',28),Sh('sq','a',28),qm]),opts:[Sh('sq','r',34),Sh('sq','a',34)],a:0,cols:2,sol:'Đỏ, vàng xen kẽ. Sau hình vàng là hình đỏ.'}),
   tjO('3.5',{q:'Vẽ tiếp 4 hình cho đúng quy luật.',pic:R([Sh('sq','b',38),Sh('sq','b',38),Sh('sq','b',20),Sh('sq','b',20),qm,qm,qm,qm]),opts:[R([Sh('sq','b',34),Sh('sq','b',34),Sh('sq','b',18),Sh('sq','b',18)],'flat'),R([Sh('sq','b',34),Sh('sq','b',18),Sh('sq','b',34),Sh('sq','b',18)],'flat'),R([Sh('sq','b',18),Sh('sq','b',18),Sh('sq','b',34),Sh('sq','b',34)],'flat')],a:0,cols:1,sol:'Nhóm lặp lại: to, to, nhỏ, nhỏ. Vẽ tiếp: to, to, nhỏ, nhỏ.'}),
   tjQ('3.6',{q:'Xếp 4 hình tiếp theo cho đúng quy luật.',say:'Nhóm hình lặp lại. Em chạm lần lượt 4 hình tiếp theo.',pic:R([Sh('sq','b',26),Sh('tr','g',26),Sh('ci','r',26),Sh('rc','a',26),qm,qm,qm,qm]),opts:[Sh('ci','r',32),Sh('rc','a',32),Sh('sq','b',32),Sh('tr','g',32)],a:[2,3,0,1],sol:'Nhóm lặp lại: vuông, tam giác, tròn, chữ nhật. Vẽ tiếp đúng thứ tự đó.'})],
  [tjO('3.7a',{q:'Mỗi mũi tên chỉ đổi một điều. Từ hình 2 sang hình 3, cái gì thay đổi?',pic:R([Sh('sq','r',36),Sh('sq','r',20),Sh('sq','a',20),Sh('sq','a',36),Sh('sq','r',36),Sh('sq','r',20)]),opts:[T('Màu'),T('To – nhỏ')],a:0,cols:2,sol:'Hình 2 và hình 3 cùng nhỏ, chỉ đổi màu đỏ thành vàng.'}),
   tjO('3.7b',{q:'Từ hình 3 sang hình 4, cái gì thay đổi?',pic:R([Sh('sq','r',36),Sh('sq','r',20),Sh('sq','a',20),Sh('sq','a',36),Sh('sq','r',36),Sh('sq','r',20)]),opts:[T('Màu'),T('To – nhỏ')],a:1,cols:2,sol:'Hình 3 và hình 4 cùng màu vàng, chỉ đổi nhỏ thành to. Cỡ và màu thay nhau đổi.'}),
   tjO('3.8a',{q:'Mỗi hàng vẽ theo cùng một quy luật. Hàng nào có một ô vẽ sai?',opts:[R([S('star',26),S('palm',28),S('flower',26)],'flat'),R([S('star',26),S('palm',28),S('star',26)],'flat'),R([S('star',26),S('palm',28),S('flower',26)],'flat')],a:1,cols:1,sol:'Mỗi hàng là: ngôi sao, cây, bông hoa. Ô cuối của hàng giữa vẽ ngôi sao là sai.'}),
   tjO('3.8b',{q:'Ô sai phải vẽ lại thành hình gì?',pic:R([S('star',26),S('palm',28),qm],'flat'),opts:[S('star',32),S('palm',32),S('flower',32)],a:2,cols:3,sol:'Mỗi hàng là: ngôi sao, cây, bông hoa. Vẽ lại bông hoa.'}),
   tjO('3.9',{q:'Tranh 3 thay đổi thế nào so với tranh 2?',say:'Tranh một có con mèo. Tranh hai có con mèo và quả bóng. Tranh ba thay đổi thế nào so với tranh hai?',pic:R([`<span class="tjbox">${S('cat',26)}</span>`,'→',`<span class="tjbox">${S('cat',26)}${S('ball',20)}</span>`,'→',`<span class="tjbox">${S('ball',20)}</span>`]),opts:[T('Thêm quả bóng'),T('Mất con mèo'),T('Thêm con cá')],a:1,cols:1,sol:'Tranh 2 có mèo và bóng. Tranh 3 chỉ còn quả bóng: mất con mèo.'})],
  [tjO('3.10',{q:'Tô tiếp các hạt đến hạt thứ 10. Hạt thứ 10 là hạt gì?',pic:R([ci('r'),ci('b'),ci('a'),qm,qm,qm,qm,qm,qm,qm]),opts:[ci('r'),ci('b'),ci('a')],a:0,cols:3,sol:'Nhóm lặp lại: đỏ, xanh, vàng. Tô tiếp: đỏ, xanh, vàng, đỏ, xanh, vàng, đỏ. Hạt thứ 10 là hạt đỏ.'})]]};

/* ======================= TUẦN 4 · PHÂN LOẠI VÀ TÌM HÌNH KHÁC LOẠI ======================= */
const F5=[Sh('ci','r',20),Sh('ci','a',20),Sh('sq','r',20),Sh('ci','a',36),Sh('sq','r',36)];
const N9=[Sh('ci','r',40),Sh('ci','b',28),Sh('ci','a',18),Sh('sq','b',40),Sh('sq','a',28),Sh('sq','r',18),Sh('tr','a',40),Sh('tr','r',28),Sh('tr','b',18)];
const W4={id:'tj1w04',grade:1,week:4,chap:CH,chapEn:CHE,kind:'TD',title:'Phân loại và tìm hình khác loại',titleEn:'Sorting and the odd one out',
 goal:'chia nhóm theo một dấu hiệu, tìm hình khác loại và nói vì sao',
 know:[{t:'Phân loại',h:'<p>• Chọn <b>một dấu hiệu</b> (hình dạng, to – nhỏ, màu) rồi chia nhóm.</p><p>• Một bộ hình có thể chia theo <b>nhiều cách</b>.</p>',
   say:'Chọn một dấu hiệu như hình dạng, to nhỏ, màu, rồi chia nhóm. Một bộ hình có thể chia theo nhiều cách.'}],
 vd:[
  {title:'Khoanh thành nhóm cùng loại',
   steps:[{w:'q',t:'Khoanh các tranh thành nhóm, mỗi nhóm cùng một loại.',p:R([S('cat',30),S('apple',28),S('car',30),S('fish',30),S('carrot',28),S('boatH',30),S('chick',30),S('egg',26),S('pboat',30)])},
    {w:'j',t:'Con mèo và quả táo cạnh nhau, cho vào một nhóm!'},
    {w:'n',t:'Đứng cạnh nhau chưa chắc cùng loại. Hỏi: cái này là gì? Con vật, đồ ăn hay xe cộ?'},
    {w:'t',t:'Ba nhóm: con vật (mèo, cá, gà con); đồ ăn (táo, cà rốt, trứng); xe, thuyền (ô tô, hai chiếc thuyền).'}],
   check:tjP('4.1',{q:'Chọn tất cả các <b>con vật</b>.',say:'Chạm vào tất cả các con vật, rồi bấm Kiểm tra.',opts:[S('cat',32),S('apple',30),S('car',32),S('fish',32),S('chick',32),S('egg',28)],a:[0,3,4],sol:'Con vật là mèo, cá, gà con.'})},
  {title:'Một bộ hình, nhiều cách chia',
   steps:[{w:'q',t:'Chia 5 hình thành hai nhóm. Mỗi lần chọn một dấu hiệu: a, theo màu; b, theo hình dạng; c, theo to – nhỏ.',p:R(F5)},
    {w:'j',t:'Chia một lần là xong!'},
    {w:'n',t:'Mỗi lần chỉ nhìn <b>một</b> dấu hiệu. Đổi dấu hiệu là đổi cách chia.'},
    {w:'t',t:'a, Theo màu: đỏ (hình 1, 3, 5) và vàng (hình 2, 4). b, Theo hình dạng: tròn (hình 1, 2, 4) và vuông (hình 3, 5). c, Theo to – nhỏ: nhỏ (hình 1, 2, 3) và to (hình 4, 5).'}],
   check:tjP('4.2',{q:'Chia theo hình dạng: chọn tất cả các <b>hình tròn</b>.',opts:F5,a:[0,1,3],sol:'Hình 1, 2, 4 là hình tròn; hình 3, 5 là hình vuông.'})},
  {title:'Hình nào khác loại? Vì sao?',
   steps:[{w:'q',t:'Hình nào có thể khác loại? Vì sao? Còn cách trả lời khác không?',p:R([Sh('sq','b',22),Sh('sq','b',22),Sh('ci','b',22),Sh('sq','b',40)])},
    {w:'j',t:'Hình tròn khác loại, vì các hình kia đều là hình vuông!'},
    {w:'n',t:'Đúng. Nhưng còn cách khác: hình vuông to khác loại, vì các hình kia đều nhỏ.'},
    {w:'t',t:'Có hai cách trả lời: hình tròn khác loại (các hình kia là hình vuông); hoặc hình vuông to khác loại (các hình kia đều nhỏ).'}],
   check:tjO('4.3',{q:'Nam chọn hình vuông to là hình khác loại. Vì sao?',pic:R([Sh('sq','b',22),Sh('sq','b',22),Sh('ci','b',22),Sh('sq','b',40)]),opts:['Vì các hình kia đều nhỏ','Vì nó là hình vuông','Vì nó màu xanh'],a:0,cols:1,sol:'Hình vuông to khác loại vì các hình kia đều nhỏ. Chọn hình tròn cũng đúng, vì các hình kia đều là hình vuông.'})}],
 lv:[
  [tjO('4.4a',{q:'Hình đặt nghiêng này cùng dạng với hình mẫu nào?',pic:R([rot(Sh('sq','b',34),45)]),opts:[Sh('tr','b',34),Sh('ci','b',34),Sh('sq','b',34)],a:2,cols:3,sol:'Hình vuông đặt nghiêng vẫn là hình vuông.'}),
   tjO('4.4b',{q:'Hình này cùng dạng với hình mẫu nào?',pic:R([rot(Sh('tr','g',34),180)]),opts:[Sh('tr','b',34),Sh('ci','b',34),Sh('sq','b',34)],a:0,cols:3,sol:'Hình tam giác quay ngược vẫn là hình tam giác: có 3 cạnh.'}),
   tjO('4.5',{q:'Tô các hình theo mẫu. Hình tròn phải tô màu gì?',say:'Theo mẫu: hình chữ nhật màu vàng, hình tròn màu đỏ, hình vuông màu xanh. Hình tròn phải tô màu gì?',pic:`<div class="tjbox">Mẫu: ${Sh('rc','a',24)} ${Sh('ci','r',24)} ${Sh('sq','b',24)}</div>`,opts:[Sh('ci','a',34),Sh('ci','r',34),Sh('ci','b',34)],a:1,cols:3,sol:'Theo mẫu, mọi hình tròn tô màu đỏ, mọi hình chữ nhật màu vàng, mọi hình vuông màu xanh.'}),
   tjO('4.6',{q:'Chọn vật <b>khác loại</b>.',opts:[S('apple',34),S('plantF_cam',34),S('bug',34),S('plantF_dau',34)],a:2,cols:4,sol:'Con bọ rùa khác loại. Các vật kia đều là quả.'})],
  [tjP('4.7a',{q:'Chia 9 hình thành 3 nhóm. Cách 1 – theo màu: chọn các hình <b>màu đỏ</b>.',opts:N9,a:[0,5,7],sol:'3 hình màu đỏ: hình tròn to, hình vuông nhỏ, hình tam giác vừa.'}),
   tjP('4.7b',{q:'Cách 2 – theo to – nhỏ: chọn các hình <b>to</b>.',opts:N9,a:[0,3,6],sol:'3 hình to: hình tròn, hình vuông, hình tam giác to nhất.'}),
   tjP('4.7c',{q:'Cách 3 – theo hình dạng: chọn các <b>hình tam giác</b>.',opts:N9,a:[6,7,8],sol:'3 hình tam giác. Cả ba cách chia đều đúng.'}),
   tjN('4.8a',{q:'Túi lớn có 3 hình tròn, 4 hình tam giác, 2 hình vuông. Túi nhỏ ghi "<b>không phải hình tròn</b>" có mấy hình?',pic:R([...rep(Sh('ci','r',22),3),...rep(Sh('tr','g',22),4),...rep(Sh('sq','b',22),2)]),a:6,sol:'Không phải hình tròn là 4 hình tam giác và 2 hình vuông: có 6 hình.'}),
   tjO('4.8b',{q:'Hình vuông bỏ vào túi nào?',opts:['Túi "hình tròn"','Túi "không phải hình tròn"','Túi "hình tam giác"'],a:1,cols:1,sol:'Hình vuông không phải hình tròn, cũng không phải hình tam giác, nên bỏ vào túi "không phải hình tròn".'}),
   tjO('4.9',{q:'Vẽ hình còn thiếu vào bảng.',say:'Mỗi hàng là một loại hình, mỗi cột là một cỡ. Hình nào còn thiếu?',pic:tjGrid(3,3,{'0,2':Sh('ci','r',14),'1,2':Sh('ci','r',24),'2,2':Sh('ci','r',34),'0,1':Sh('tr','g',14),'1,1':Sh('tr','g',24),'2,1':Sh('tr','g',34),'0,0':Sh('sq','b',14),'1,0':qm,'2,0':Sh('sq','b',34)},'plain'),opts:[Sh('sq','b',14),Sh('sq','b',24),Sh('ci','r',24),Sh('sq','b',34)],a:1,cols:4,sol:'Hàng dưới là các hình vuông, cột giữa là các hình cỡ vừa. Vẽ hình vuông cỡ vừa.'})],
  [tjO('4.10',{q:'Hình nào vẽ vào ô có dấu ? cho đúng?',say:'Mỗi hàng một màu, mỗi cột một hình. Hình nào vẽ vào ô có dấu hỏi?',pic:tjGrid(3,3,{'0,2':Sh('ci','r',26),'1,2':Sh('sq','r',26),'2,2':Sh('tr','r',26),'0,1':Sh('ci','b',26),'1,1':Sh('sq','b',26),'2,1':Sh('tr','b',26),'0,0':Sh('ci','a',26),'1,0':Sh('sq','a',26),'2,0':qm},'plain'),opts:[Sh('tr','b',30),Sh('sq','a',30),Sh('tr','a',30),Sh('tr','r',30)],a:2,cols:4,sol:'Hàng dưới là các hình màu vàng, cột cuối là các hình tam giác. Ô dấu ? là hình tam giác màu vàng.'})]]};

tjAdd([W1,W2,W3,W4]);
})();
