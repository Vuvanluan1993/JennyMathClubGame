// Kiểm tra Toán Jenny · sách Clb (cần đã chạy tools/build.py).
//   node tools/test/toan-jenny.js [chup]  → mọi buổi: đủ Kiến thức, 3 Ví dụ, 3 màn; mọi câu có đáp án hợp lệ;
//   học thử từng buổi từ đầu đến cuối (ví dụ, làm đúng hết các màn), sao đúng theo số bài, câu sai vào Sổ lỗi sai
//   và Luyện lỗi gọi lại được; không tràn khổ 320/375/414px. Thêm "chup" để lưu ảnh vào dist/_tj/.
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'..','..');const EXE=process.env.CHROME||'/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const CHUP=process.argv.includes('chup');
(async()=>{const b=await chromium.launch({executablePath:fs.existsSync(EXE)?EXE:undefined});
 const tmp=path.join(ROOT,'dist','_tj.html');fs.writeFileSync(tmp,'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+fs.readFileSync(path.join(ROOT,'dist','lop-hoc-ao-jenny.html'),'utf8')+'</body></html>');
 const out=path.join(ROOT,'dist','_tj');if(CHUP)fs.mkdirSync(out,{recursive:true});
 let fail=0;
 const W=[320,375,414];
 for(const w of W){const p=await b.newPage({viewport:{width:w,height:780},isMobile:true,hasTouch:true});const er=[];p.on('pageerror',e=>er.push(e.message));
  await p.goto('file://'+tmp);await p.waitForTimeout(300);
  const units=await p.evaluate(()=>{try{localStorage.clear()}catch(e){};fresh();role='hs';(0,eval)("sid='na'");const st=S.st.na;st.grade=1;st.active=true;UNL=true;try{speechSynthesis.cancel=()=>{};}catch(e){};window.sayJ=()=>{};
   return P2_1.filter(x=>x.book).map(x=>x.id)});
  const shot=async n=>{if(CHUP&&w===375){await p.waitForTimeout(400);await p.screenshot({path:path.join(out,n+'.png'),fullPage:true})}};
  const over=async where=>{const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1){fail++;console.log(`✗ ${w}px tràn ngang ${o}px · ${where}`)}};
  await p.evaluate(()=>go({k:'home',tab:'jenny'}));await over('tab Toán Jenny');await shot('00-tab');
  for(const id of units){
   const info=await p.evaluate(id=>{const x=ju1(id),bad=[];if(!x.know||!x.know.length)bad.push('thiếu Kiến thức');if(!x.vd||x.vd.length!==3)bad.push('cần 3 ví dụ');if(x.lv.length!==3)bad.push('cần 3 màn');
     const chk=(q,w)=>{if(!q.q||!q.sol)bad.push(w+' thiếu đề/lời giải');
      if(q.type==='opt'&&!(q.opts.length>=2&&Number.isInteger(q.a)&&q.a>=0&&q.a<q.opts.length))bad.push(w+' đáp án chọn sai');
      if(q.type==='pick'&&!(q.a.length&&q.a.every(i=>i<q.opts.length)&&q.a.join()===q.a.slice().sort((a,b)=>a-b).join()))bad.push(w+' đáp án khoanh sai');
      if(q.type==='order'&&!(q.a.length===q.opts.length&&new Set(q.a).size===q.a.length))bad.push(w+' đáp án xếp sai');
      if((q.type==='num'||q.type==='build')&&!Number.isInteger(q.a))bad.push(w+' đáp án số sai')};
     x.vd.forEach((v,i)=>{if(!v.steps.length)bad.push('ví dụ '+(i+1)+' trống');chk(v.check(),'VD'+(i+1))});
     x.lv.forEach((L,i)=>L.forEach(f=>chk(f(),'màn '+(i+1)+' bài '+f.bai)));return{bad,week:x.week,star:x.star}},id);
   info.bad.forEach(s=>{fail++;console.log(`✗ ${id}: ${s}`)});
   // học thử
   await p.evaluate(id=>go({k:'jenny',id}),id);await over(id+' trang buổi');if(id.endsWith('01'))await shot('01-buoi');
   await p.evaluate(id=>go({k:'jslide',id,i:0}),id);await over(id+' kiến thức');if(id.endsWith('01'))await shot('02-kien-thuc');
   await p.evaluate(()=>{tjSt(S.st[sid],tjBook(scr.id)).intro=true});
   for(let v=0;v<3;v++){await p.evaluate(([id,v])=>go({k:'jex',id,v,s:0}),[id,v]);
    const n=await p.evaluate(()=>tjBook(scr.id).vd[scr.v].steps.length);for(let k=0;k<n;k++){await p.evaluate(()=>tjNext());await over(`${id} VD${v+1} bước ${k+1}`)}
    if(v===0&&(id.endsWith('01')||id.endsWith('02')))await shot(id+'-vd1');
    const vr=await p.evaluate(()=>{const q=scr.cq,pickq=Array.isArray(q.a);if(pickq){tjVdSel(q.a[0]);tjVdAns(scr.sel)}else tjVdAns((q.a+1)%q.opts.length);if(scr.ok)return'sai mà báo đúng';if(pickq){scr.sel=[];q.a.forEach(k=>tjVdSel(k));tjVdAns(scr.sel)}else tjVdAns(q.a);
     if(!scr.ok)return'đúng mà báo sai';const t=document.querySelector('.tjchk').textContent;return /undefined/.test(t)?'hiện chữ undefined':'ok'});
    if(vr!=='ok'){fail++;console.log(`✗ ${id} VD${v+1} câu thử: ${vr}`)}await over(`${id} VD${v+1} câu thử`);
    await p.evaluate(()=>tjVdDone())}
   const ex=await p.evaluate(id=>j1s(S.st.na,id).ex,id);if(!ex){fail++;console.log('✗ '+id+' xong 3 ví dụ mà chưa mở màn')}
   for(let L=0;L<3;L++){await p.evaluate(([id,L])=>startJ1(id,L),[id,L]);const n=await p.evaluate(()=>scr.qs.length);
    for(let j=0;j<n;j++){await over(`${id} màn ${L+1} câu ${j+1}`);if(await p.evaluate(()=>/undefined/.test(document.querySelector('.game').textContent))){fail++;console.log(`✗ ${id} màn ${L+1} câu ${j+1}: hiện chữ undefined`)}if(CHUP&&w===375&&j===0)await shot(`${id}-man${L+1}`);
     const ok=await p.evaluate(()=>{const q=q1();if(q.type==='order'){q.a.forEach(i=>ord1(i))}else if(q.type==='build'){scr.cnt=q.a;ans1(q.a)}else if(q.type==='num'){scr.inp=String(q.a);ans1(q.a)}else ans1(q.type==='pick'?q.a.slice():q.a);const s=scr.sheet&&scr.sheet.kind;if(s==='ok')next1();return s});
     if(ok!=='ok'){fail++;console.log(`✗ ${id} màn ${L+1} câu ${j+1}: trả lời đúng mà báo "${ok}"`);await p.evaluate(()=>next1())}}
    const r=await p.evaluate(()=>({pass:scr.pass,star:scr.newStar,end:scr.end}));
    if(!r.end||!r.pass){fail++;console.log(`✗ ${id} màn ${L+1} không qua`)}else if(r.star!==info.star[L]){fail++;console.log(`✗ ${id} màn ${L+1}: sao ${r.star}, cần ${info.star[L]}`)}}
  }
  // câu sai → Sổ lỗi sai → Luyện lỗi gọi lại được
  const mz=await p.evaluate(()=>{const id=P2_1.find(x=>x.book).id;startJ1(id,0);const q=q1();const wrong=q.type==='opt'?(q.a+1)%q.opts.length:q.type==='num'?q.a+1:null;if(wrong===null)return'bỏ qua';ans1(wrong);const M=mist(S.st.na);const k=Object.keys(M).find(k=>k.startsWith(id));if(!k)return'không ghi lỗi';try{startFix1();return scr.fix&&scr.qs.length?'ok':'không mở luyện lỗi'}catch(e){return'lỗi '+e.message}});
  if(mz!=='ok'&&mz!=='bỏ qua'){fail++;console.log('✗ Sổ lỗi sai: '+mz)}
  // trang giáo viên, phụ huynh, sao tổng không lỗi
  await p.evaluate(()=>{totalStars(S.st.na);try{role='gv';render()}catch(e){throw e}role='hs'});
  if(er.length){fail+=er.length;er.slice(0,5).forEach(e=>console.log(`✗ ${w}px lỗi trang: ${e}`))}
  await p.close()}
 await b.close();try{fs.unlinkSync(tmp)}catch(e){}
 console.log(fail?`KHÔNG ĐẠT (${fail} lỗi)`:'ĐẠT · Toán Jenny sách Clb');process.exit(fail?1:0)})();
