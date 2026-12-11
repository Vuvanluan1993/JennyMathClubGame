/* ===================== TOÁN JENNY · SÁCH CLB (lớp 1–5) =====================
   Khung buổi học theo "Bộ sách bài tập Toán nâng cao lớp 1–5" của Clb (bản 2, theo sách Nga).
   1 tiết sách = 1 buổi (1 tuần). Buổi gồm:
     Kiến thức cần nhớ → 3 Ví dụ hội thoại Jenny – Nam (bấm từng bước, thay video)
     → Luyện tập ★ → Luyện tập ★★ → Thử thách ★★★.
   Giữ số gốc của sách; mỗi ý a, b, c là một câu chấm được. Sai lần đầu → Sổ lỗi sai.
   Sao: mỗi bài ★ = 1 sao, ★★ = 2 sao, ★★★ = 3 sao (x.star = sao của từng màn).
   Nội dung từng lớp nằm ở js/content/toan-jenny/. Luật: docs/LUAT-DA-CHOT.md (mục Toán Jenny sách Clb). */

/* ---- hình vẽ dùng chung ---- */
function tjS(n,z,st){return`<span class="tjs"${st?` style="${st}"`:''}>${spr(n,z||36)}</span>`}
function tjSh(sh,c,z,st){return tjS(`sh_${sh}_${c}`,z||34,st)}          // sh: sq ci tr rc · c: r b g a p o
function tjRow(a,cls){return`<div class="tjrow ${cls||''}">${a.join('')}</div>`}
function tjRep(h,n){return Array.from({length:n},()=>h)}
/* ghép đôi: hàng trên n hình, hàng dưới m hình; nối=true thì vẽ dây nối từng đôi, hình thừa có nhãn */
function tjPair(top,n,bot,m,noi,z){const k=Math.max(n,m);let h='';for(let i=0;i<k;i++){const a=i<n,b=i<m;
  h+=`<div class="tjpc">${a?tjS(top,z||32):'<span class="tjs tjno"></span>'}<i class="tjln ${noi&&a&&b?'on':''}"></i>${b?tjS(bot,z||32):'<span class="tjs tjno"></span>'}${noi&&(a!==b)?'<em class="tjx">thừa</em>':''}</div>`}
  return`<div class="tjpair">${h}</div>`}
/* lưới ô: cells{'x,y':html}, y = 0 là hàng dưới cùng */
function tjGrid(W,H,cells,cls){let h='';for(let y=H-1;y>=0;y--)for(let x=0;x<W;x++)h+=`<span class="tjc">${cells[x+','+y]||''}</span>`;
  return`<div class="tjgrid ${cls||''}" style="grid-template-columns:repeat(${W},40px)">${h}</div>`}
function tjBar(w,lab){return`<div class="tjbarrow">${lab?`<b>${lab}</b>`:''}<i class="tjbar" style="width:${w}px"></i></div>`}
function tjBox(h){return`<div class="tjbox">${h}</div>`}

/* ---- tạo câu hỏi (mỗi hàm trả về một hàm sinh câu, để Sổ lỗi sai gọi lại được) ---- */
function tjTag(bai,q){return`<span class="tjtag">Bài ${bai}</span> ${q}`}
function tjMk(bai,o){const f=()=>{const q={...o};q.q=tjTag(bai,o.q);if(o.pic)q.pic=`<div class="tjcol">${o.pic}</div>`;if(!q.say)q.say=String(o.q).replace(/<[^>]*>/g,' ');return q};f.bai=bai;return f}
const tjO=(bai,o)=>tjMk(bai,{type:'opt',...o,opts:o.opts.map((h,v)=>({h,v}))});     // chọn 1
const tjP=(bai,o)=>tjMk(bai,{type:'pick',...o});                                         // chọn nhiều (khoanh)
const tjQ=(bai,o)=>tjMk(bai,{type:'order',...o});                                        // xếp thứ tự
const tjN=(bai,o)=>tjMk(bai,{type:'num',...o});                                          // điền số
const tjB=(bai,o)=>tjMk(bai,{type:'build',...o});                                        // thêm/bớt hình

/* ---- đăng kí nội dung ---- */
const TJB=[];
const tjE=(x,k)=>arcT(x[k],x[k+'En']||x[k]);   // tên tiếng Anh nếu có   // các buổi sách Clb, mọi lớp
function tjAdd(units){units.forEach(u=>{u.book=1;u.draft=false;u.slides=u.slides||[];u.ex=u.ex||{};
  u.star=u.lv.map((L,i)=>new Set(L.map(f=>String(f.bai).replace(/[a-z]$/,''))).size*(i+1));   // số bài × (1, 2, 3)
  TJB.push(u)});
  const G=new Set(units.map(u=>u.grade));
  /* bỏ các buổi mẫu cũ của lớp đó (nội dung mẫu trước khi có sách Clb) */
  for(let i=P2_1.length-1;i>=0;i--)if(G.has(P2_1[i].grade)&&!P2_1[i].book)P2_1.splice(i,1);
  units.forEach(u=>P2_1.push(u))}
const tjBook=id=>{const x=ju1(id);return x&&x.book?x:null};
const tjGot=(st,x)=>j1s(st,x.id).m.reduce((a,v,i)=>a+(v?(x.star||STAR2)[i]:0),0);
const tjMax=x=>(x.star||STAR2).reduce((a,b)=>a+b,0);
function tjSt(st,x){const s=j1s(st,x.id);if(!s.vd)s.vd=[false,false,false];return s}

/* ---- tab Toán Jenny: danh sách tuần theo chương ---- */
{const _t=viewJTab1;viewJTab1=function(st){const L=P2_1.filter(x=>x.grade===st.grade&&x.book);if(!L.length||!st.active)return _t.apply(this,arguments);
  let ch='',h='';L.sort((a,b)=>a.week-b.week).forEach(x=>{if(x.chap!==ch){ch=x.chap;h+=`<h3 class="tjch">${esc(tjE(x,'chap'))}</h3>`}
   const open=UNL||!!S.open[x.id],got=tjGot(st,x),mx=tjMax(x);
   h+=`<button class="pxq ${open?'mist':''}" style="${open?'':'opacity:.7'}" ${open?`onclick="go({k:'jenny',id:'${x.id}'})"`:`onclick="toast(arcT('Cô giáo chưa mở tuần này.','Your teacher has not opened this week yet.'))"`}><span class="pxq-ic">${open?spr('star',38):spr('lock',30)}</span><span class="pxq-tx"><b>${arcT('Tuần','Week')} ${x.week} · ${esc(tjE(x,'title'))}</b><span>${open?`${got}/${mx} ${arcT('sao','stars')}`:arcT('cô chưa mở','not opened yet')} · ${x.kind==='TD'?arcT('Toán tư duy','Thinking maths'):arcT('Nâng cao','Advanced')}</span></span><span class="pxq-go">${open?(got?arcT('Học tiếp ▶','Continue ▶'):arcT('Vào học ▶','Start ▶')):arcT('Khóa','Locked')}</span></button>`});
  const last=Math.max(...L.map(x=>x.week));
  return`<div class="grid"><section class="card paidbox"><div class="secthead"><h2>Toán Jenny · ${arcT('Lớp','Grade')} ${st.grade}</h2><span class="tag paid">${arcT('Mỗi tuần 1 buổi','One lesson a week')}</span></div><p class="muted" style="margin:4px 0 12px">${arcT('Cô giáo mở tuần nào thì em học tuần đó. Mỗi buổi: Kiến thức cần nhớ, 3 Ví dụ cùng Jenny và Nam, Luyện tập ★, ★★ và Thử thách ★★★.','Your teacher opens one week at a time. Each lesson: Key ideas, 3 examples with Jenny and Nam, Practice ★, ★★ and Challenge ★★★.')}</p>
   <div class="grid" style="gap:12px">${h}${last<40?`<p class="muted" style="margin:4px 0 0">${arcT(`Tuần ${last+1}–40 đang được soạn.`,`Weeks ${last+1}–40 are being written.`)}</p>`:''}</div></section></div>`}}

/* ---- trang một buổi ---- */
{const _v=viewJenny1;viewJenny1=function(){const x=tjBook(scr.id);if(!x)return _v.apply(this,arguments);const st=S.st[sid],s=tjSt(st,x);
  const nb=L=>new Set(x.lv[L].map(f=>String(f.bai).replace(/[a-z]$/,''))).size;
  const items=[{done:s.intro,can:true,t:'Kiến thức cần nhớ',d:`${x.know.length} ý · Jenny đọc`,act:`go({k:'jslide',id:'${x.id}',i:0})`,lbl:s.intro?'Xem lại':'Xem'}]
   .concat(x.vd.map((v,i)=>({done:s.vd[i],can:UNL||s.intro&&(i===0||s.vd[i-1]),t:`Ví dụ ${i+1} · ${v.title}`,d:'Cùng Jenny và Nam',act:`go({k:'jex',id:'${x.id}',v:${i},s:0})`,lbl:s.vd[i]?'Xem lại':'Học'})))
   .concat([0,1,2].map(L=>({done:s.m[L],can:UNL||s.ex&&(L===0||s.m[L-1]),t:L===2?'Thử thách ★★★':`Luyện tập ${'★'.repeat(L+1)}`,d:`${nb(L)} bài · ${x.lv[L].length} câu · 3 tim · +${x.star[L]} sao`,act:`startJ1('${x.id}',${L})`,lbl:s.m[L]?'Làm lại':'Làm'})));
  const nx=items.findIndex(i=>!i.done&&i.can);
  return`<div class="page"><div class="crumb"><button class="btn sm ghost" onclick="go({k:'home',tab:'jenny'})">← Toán Jenny</button></div>
   <div class="card"><div class="lesson">${jenny(64)}<div class="grow"><h1>Tuần ${x.week} · ${esc(x.title)}</h1><div class="muted">${esc(x.chap)} · Lớp ${x.grade}</div></div><span class="pill">${tjGot(st,x)}/${tjMax(x)} ★</span></div>
   <div class="g1goal"><b>Hôm nay em học:</b> ${esc(x.goal)}</div>
   <ul class="tl">${items.map((i,k)=>`<li class="${i.done?'done':''} ${k===nx?'next':''} ${!i.can&&!i.done?'off':''}"><span class="n">${i.done?'✓':k+1}</span><div class="grow"><b>${i.t}</b><span class="muted">${i.d}</span></div><button class="btn sm ${k===nx?'pri':''}" ${i.can?'':'disabled'} onclick="${i.act}">${i.can?i.lbl:'🔒'}</button></li>`).join('')}</ul></div></div>`}}

/* ---- Kiến thức cần nhớ ---- */
{const _v=viewJSlide1;viewJSlide1=function(){const x=tjBook(scr.id);if(!x)return _v.apply(this,arguments);
  const say=x.know.map(k=>k.t+'. '+k.say).join(' ');
  return`<div class="page"><div class="crumb"><button class="btn sm ghost" onclick="try{speechSynthesis.cancel()}catch(e){};go({k:'jenny',id:'${x.id}'})">← Tuần ${x.week}</button></div>
   <div class="card g1slide"><div class="row" style="justify-content:space-between"><span class="pill">Kiến thức cần nhớ</span><button class="btn sm" type="button" onclick="sayJ(${esc(JSON.stringify(say))})">🔊 Nghe Jenny</button></div>
   ${x.know.map(k=>`<div class="tjknow"><b>${esc(k.t)}</b>${k.h}</div>`).join('')}
   <button class="gobtn" type="button" style="margin-top:14px" onclick="tjSt(S.st[sid],tjBook('${x.id}')).intro=true;log(sid,'watched','Toán Jenny · Tuần ${x.week} · Kiến thức',0,{});save();go({k:'jenny',id:'${x.id}'})">Em nhớ rồi ✓</button></div></div>`}}

/* ---- Ví dụ: hội thoại Jenny – Nam, bấm từng bước, cuối có 1 câu cho em chọn ---- */
const TJWHO={j:['jenny','Jenny'],js:['jennySad','Jenny'],jh:['jennyHappy','Jenny'],n:['boy','Nam'],nh:['boyHappy','Nam']};
function tjStep(p){if(p.w==='q')return`<div class="tjstep tjq">${p.t}${tjPic(p.p)}</div>`;
  if(p.w==='t')return`<div class="tjstep tjsol"><b>Lời giải.</b> ${p.t}${tjPic(p.p)}</div>`;
  if(p.w==='p')return`<div class="tjstep">${tjPic(p.p)}${p.t?`<p class="tjcap">${p.t}</p>`:''}</div>`;
  const [sp,nm]=TJWHO[p.w]||TJWHO.j,right=p.w[0]==='n';
  return`<div class="tjstep tjsay ${right?'r':''}"><span class="tjav">${spr(sp,46)}<small>${nm}</small></span><div class="tjbub">${p.t}</div></div>${p.p?`<div class="tjstep">${tjPic(p.p)}</div>`:''}`}
const tjPic=p=>p?`<div class="g1pic"><div class="tjcol">${p}</div></div>`:'';
const tjTxt=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
{const _v=viewJEx1;viewJEx1=function(){const x=tjBook(scr.id);if(!x)return _v.apply(this,arguments);
  const v=x.vd[scr.v||0],n=v.steps.length,i=Math.min(scr.s||0,n),chk=i>=n,q=chk?(scr.cq||(scr.cq=v.check())):null;
  const body=v.steps.slice(0,Math.min(i+1,n)).map(tjStep).join('');
  let foot='';
  if(!chk)foot=`<div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn sm" type="button" onclick="sayJ(tjTxt(tjBook('${x.id}').vd[${scr.v||0}].steps[${i}].t))">🔊 Nghe</button><button class="gobtn" type="button" style="width:auto;padding:0 22px" onclick="tjNext()">${i<n-1?'Tiếp ▶':'Em thử nhé ▶'}</button></div>`;
  else{const done=scr.ok;
    foot=`<div class="tjstep tjchk"><div class="g1q">${jenny(46)}<div class="g1bub"><div>${q.q}</div><button class="g1spk" type="button" onclick="sayJ(scr.cq.say)" aria-label="Nghe">🔊</button></div></div>${q.pic?`<div class="g1pic">${q.pic}</div>`:''}
     ${q.type==='pick'?`<div class="g1opts c${q.cols||3} big">${q.opts.map((o,k)=>{const on=(scr.sel||[]).includes(k);return`<button type="button" class="${on?'on':''} ${done&&q.a.includes(k)?'tjok':''}" aria-pressed="${on}" ${done?'disabled':''} onclick="tjVdSel(${k})">${o.h||o}</button>`}).join('')}</div>${done?'':`<button class="gobtn" type="button" ${(scr.sel||[]).length?'':'disabled'} onclick="tjVdAns(scr.sel)">Kiểm tra</button>`}`
     :`<div class="g1opts c${q.cols||Math.min(3,q.opts.length)} ${q.big?'big':''}">${q.opts.map((o,k)=>`<button type="button" class="${done&&k===q.a?'tjok':''} ${scr.bad===k?'tjbad':''}" ${done?'disabled':''} onclick="tjVdAns(${k})">${o.h||o}</button>`).join('')}</div>`}
     ${done?`<div class="sheet ok" style="animation:none"><div class="sh"><span class="ic">✓</span><div><b>Đúng rồi!</b><div>${q.sol}</div></div></div><button class="gobtn" type="button" onclick="tjVdDone()">${(scr.v||0)<x.vd.length-1?'Sang ví dụ tiếp ▶':'Xong 3 ví dụ ✓'}</button>`:scr.bad!==undefined?`<p class="muted">Chưa đúng. Em đọc lại lời Nam rồi chọn lại nhé.</p>`:''}</div>`}
  return`<div class="page"><div class="crumb"><button class="btn sm ghost" onclick="try{speechSynthesis.cancel()}catch(e){};go({k:'jenny',id:'${x.id}'})">← Tuần ${x.week}</button></div>
   <div class="card g1slide"><div class="row" style="justify-content:space-between"><span class="pill">Ví dụ ${(scr.v||0)+1}/${x.vd.length}</span><b>${esc(v.title)}</b></div>
   <div class="tjsteps" id="tjsteps">${body}</div>${foot}</div></div>`}}
function tjSayStep(){try{const x=tjBook(scr.id),p=x.vd[scr.v||0].steps[scr.s||0];if(p)sayJ(tjTxt(p.t))}catch(e){}}
function tjNext(){scr.s=(scr.s||0)+1;sfx('tap');render();const x=tjBook(scr.id),v=x.vd[scr.v||0];if(scr.s<v.steps.length)tjSayStep();else setTimeout(()=>{try{sayJ(scr.cq.say)}catch(e){}},50);
  setTimeout(()=>{const el=document.getElementById('tjsteps');if(el&&el.lastElementChild)try{el.lastElementChild.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}},30)}
function tjVdSel(k){const s=scr.sel||(scr.sel=[]);scr.sel=s.includes(k)?s.filter(x=>x!==k):[...s,k];scr.bad=undefined;sfx('tap');render()}
function tjVdAns(k){const q=scr.cq;const ok=Array.isArray(q.a)?Array.isArray(k)&&k.slice().sort((a,b)=>a-b).join()===q.a.join():k===q.a;if(ok){scr.ok=1;scr.bad=undefined;sfx('ok');sayJ('Đúng rồi! '+tjTxt(q.sol))}else{scr.bad=Array.isArray(k)?-1:k;if(Array.isArray(k))scr.sel=[];sfx('bad');sayJ('Chưa đúng. Em thử lại nhé.')}render()}
function tjVdDone(){const x=tjBook(scr.id),st=S.st[sid],s=tjSt(st,x),v=scr.v||0;s.vd[v]=true;if(s.vd.every(Boolean))s.ex=true;
  log(sid,'studied',`Toán Jenny · Tuần ${x.week} · Ví dụ ${v+1}`,0,{});save();
  if(v<x.vd.length-1){go({k:'jex',id:x.id,v:v+1,s:0});tjSayStep()}else go({k:'jenny',id:x.id})}

/* ---- làm bài: câu cố định theo thứ tự sách, không trộn ---- */
{const _s=startJ1;startJ1=function(id,L){const x=tjBook(id);if(!x)return _s.apply(this,arguments);
  const qs=x.lv[L].map((f,gi)=>({...f(),src:[id,L,gi],key:`${id}:${L}:${gi}`,label:`Toán Jenny · Tuần ${x.week} · Bài ${f.bai}`}));
  v1Said='';go({k:'game',g1:1,part:2,id,lv:L,qs,j:0,hearts:3,ok:0,tries:0,res:[],sheet:null,picks:[],seq:[],fill:[],used:[],cnt:0,hp:0,t0:Date.now()})}}
/* sai lần đầu → Sổ lỗi sai (các buổi mẫu cũ không ghi) */
{const _a=ans1;ans1=function(v){try{const g=scr;if(g&&g.k==='game'&&g.part===2&&!g.fix&&!g.sheet&&!g.end&&g.tries===0&&tjBook(g.id)){const q=q1();if(q&&!right1(q,v))mist1Add(q)}}catch(e){}return _a.apply(this,arguments)}}
/* sao theo số bài */
{const _e=endJ1;endJ1=function(alive){const r=_e.apply(this,arguments);try{const g=scr,x=tjBook(g.id);if(x&&g.newStar){g.newStar=x.star[g.lv];save();render()}}catch(e){}return r}}

/* ---- kiểu dáng ---- */
(function(){const c=`
.tjrow{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:8px;max-width:340px;padding:8px;background:var(--surface);box-shadow:var(--f2)}
.tjrow.wide{gap:22px}.tjrow.flat{box-shadow:none;background:none;padding:2px}
.tjs{display:inline-flex;align-items:flex-end;justify-content:center}
.tjs.tjno{width:32px;height:32px}
.tjpair{display:flex;gap:6px;justify-content:center;padding:10px;background:var(--surface);box-shadow:var(--f2);max-width:340px;flex-wrap:wrap}
.tjpc{display:flex;flex-direction:column;align-items:center;position:relative;gap:2px}
.tjln{display:block;width:3px;height:22px;background:transparent}.tjln.on{background:#0079C1}
.tjx{position:absolute;top:-14px;font-style:normal;font-size:11px;font-weight:700;color:#C62828;background:#FFF3E0;padding:0 3px}
.tjgrid{display:grid;gap:2px;background:#8D6E63;padding:2px;box-shadow:var(--f2)}
.tjc{width:40px;height:40px;background:#F1F8E9;display:flex;align-items:center;justify-content:center;font-weight:700;color:#33691E}
.tjbarrow{display:flex;align-items:center;gap:8px;margin:6px 0}.tjbarrow b{min-width:18px}
.tjbar{display:block;height:16px;background:repeating-linear-gradient(90deg,#FFB300 0 12px,#FB8C00 12px 14px);box-shadow:var(--f2)}
.tjbox{padding:8px 10px;background:var(--surface);box-shadow:var(--f2);text-align:center}
.tjtag{display:inline-block;font-size:12px;font-weight:700;color:#fff;background:#0079C1;padding:0 6px;margin-right:4px;vertical-align:middle}
.tjch{margin:14px 0 2px;font-family:VT323,monospace;font-size:22px;color:var(--ink)}
.tjknow{padding:10px 12px;margin:10px 0;background:var(--surface);box-shadow:var(--f2)}.tjknow b{display:block;margin-bottom:4px;color:#0079C1}
.tjknow p{margin:4px 0}
.tjsteps{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.tjstep{animation:tjfade .3s}
@keyframes tjfade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.tjcol{display:flex;flex-direction:column;align-items:center;gap:6px}
.tjpair{gap:4px}
.tjq{padding:10px 12px;background:#FFF8E1;color:#3E2723;box-shadow:var(--f2)}
.tjsol{padding:10px 12px;background:#E8F5E9;color:#1B5E20;box-shadow:var(--f2)}
.tjsay{display:flex;gap:8px;align-items:flex-start}.tjsay.r{flex-direction:row-reverse}
.tjav{display:flex;flex-direction:column;align-items:center;min-width:52px}.tjav small{font-weight:700;font-size:12px}
.tjbub{padding:8px 12px;background:var(--surface);box-shadow:var(--f2);max-width:78%}
.tjsay.r .tjbub{background:#E3F2FD;color:#0D47A1}
.tjcap{margin:6px 0 0;text-align:center;font-size:14px}
.tjchk{margin-top:12px}
.g1opts button.tjok{outline:3px solid #2E7D32}.g1opts button.tjbad{outline:3px solid #C62828;opacity:.7}
.tjflip img{transform:scaleX(-1)}
.tjtxt{font-size:18px;font-weight:600}
`;try{const s=document.createElement('style');s.textContent=c;document.head.appendChild(s)}catch(e){}})();
