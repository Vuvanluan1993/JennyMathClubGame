/* Jenny Math Games – khung dùng chung */
(function(){
const J=window.J={};
const $=s=>document.querySelector(s);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
J.LS=LS;
J.rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
J.pick=a=>a[J.rnd(0,a.length-1)];
J.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=J.rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
J.h=(tag,props,...kids)=>{const e=document.createElement(tag);
  if(props)for(const k in props){const v=props[k];
    if(k==='class')e.className=v;else if(k==='style'&&typeof v==='object')Object.assign(e.style,v);
    else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='html')e.innerHTML=v;
    else if(v!==false&&v!=null)e.setAttribute(k,v)}
  for(const c of kids.flat(9)){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(c))}
  return e};
const h=J.h;
J.gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
J.isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
J.frac=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
/* hạng của ma trận (khử Gauss) */
J.rank=M=>{M=M.map(r=>r.slice());let r=0;const n=M.length,m=n?M[0].length:0;
  for(let c=0;c<m&&r<n;c++){let p=r;for(let i=r;i<n;i++)if(Math.abs(M[i][c])>Math.abs(M[p][c]))p=i;
    if(Math.abs(M[p][c])<1e-9)continue;[M[r],M[p]]=[M[p],M[r]];
    for(let i=r+1;i<n;i++){const f=M[i][c]/M[r][c];for(let k=c;k<m;k++)M[i][k]-=f*M[r][k]}r++}
  return r};
/* âm thanh */
let ac;J.muted=()=>LS.get('jmg:mute',0)===1;
J.sfx=n=>{if(J.muted())return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const seq={ok:[[660,.08],[880,.12]],bad:[[200,.2]],click:[[520,.04]],win:[[523,.1],[659,.1],[784,.1],[1047,.28]],lose:[[330,.15],[262,.15],[196,.3]]}[n]||[[440,.05]];
  let t=ac.currentTime;for(const[f,d]of seq){const o=ac.createOscillator(),g=ac.createGain();o.type=n==='bad'?'sawtooth':'triangle';o.frequency.value=f;
    g.gain.setValueAtTime(n==='bad'?.06:.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d);t+=d*.9}}catch(e){}};
/* cửa sổ */
let ov=null;
function closeM(){if(ov){ov.remove();ov=null}}
function modal(inner){closeM();ov=h('div',{class:'ov'},h('div',{class:'dlg'},inner));document.body.append(ov)}
J.modal=modal;J.closeModal=()=>{closeM();const s=document.querySelector('.splash');if(s)s.remove()};
function confetti(){const em=['⭐','🎉','✨','🎈','💜','🧡'];for(let i=0;i<26;i++){const s=h('span',{class:'cf'},J.pick(em));s.style.left=J.rnd(0,96)+'vw';s.style.animationDuration=(1.6+Math.random()*1.8)+'s';s.style.animationDelay=(Math.random()*.6)+'s';document.body.append(s);setTimeout(()=>s.remove(),4200)}}
let cfg,levels,fitU=[20,24];
function fit(){const s=$('#stage');if(!s||!J.board)return;let[W,H,PW,PH]=fitU;const w=s.clientWidth-12,hh=s.clientHeight-12;
  const port=PW&&w<hh;if(port){W=PW;H=PH}J.board.classList.toggle('port',!!port);J.board.classList.toggle('land',!port);
  const u=Math.max(4,Math.min(w/W,hh/H));J.board.style.fontSize=u+'px';J.board.style.width=W+'em';J.board.style.height=H+'em'}
J.units=(W,H,PW,PH)=>{fitU=[W,H,PW,PH];fit()};
J.stat=t=>{$('#stat').innerHTML=t};
let tm=null;
J.stopTimer=()=>{clearInterval(tm);tm=null};
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
J.startTimer=()=>{J.stopTimer();J.time=0;$('#timer').textContent='⏱ 0:00';tm=setInterval(()=>{J.time++;$('#timer').textContent='⏱ '+fmt(J.time)},1000)};
J.countdown=(sec,onEnd)=>{J.stopTimer();J.time=sec;$('#timer').textContent='⏱ '+fmt(sec);tm=setInterval(()=>{J.time--;$('#timer').textContent='⏱ '+fmt(Math.max(0,J.time));if(J.time<=0){J.stopTimer();onEnd()}},1000)};
let tt;
J.toast=(m,kind)=>{const t=$('#toast');t.innerHTML=m;t.className='show '+(kind||'');clearTimeout(tt);tt=setTimeout(()=>t.className='',1900)};
J.numpad=(onKey,keys)=>{keys=keys||'1234567890⌫';const ks=[...keys];
  const el=h('div',{class:'pad'},ks.map(k=>h('button',{class:'key',onclick:()=>{J.sfx('click');onKey(k)}},k)));
  J._kb=e=>{let k=e.key;if(k==='Backspace'||k==='Delete')k='⌫';if(k==='Enter')k='✔';if(ks.includes(k)){onKey(k);e.preventDefault()}};return el};
document.addEventListener('keydown',e=>{if(ov){if(e.key==='Escape')closeM();return}J._kb&&J._kb(e)});
function setLevel(i){J.level=i;LS.set('jmg:lv:'+cfg.id,i);document.querySelectorAll('.seg button').forEach((b,k)=>b.classList.toggle('on',k===i));J.newGame()}
J.newGame=()=>{J._lp=(J._lp||0)+1;J.stopTimer();$('#timer').textContent='';J._kb=null;closeM();J.board.innerHTML='';J.board.className='';J.stat('');cfg.start(J.level,J.board);fit()};
const starsEl=n=>h('div',{class:'stars'},[1,2,3].map(i=>h('i',{class:i<=n?'on':''},'⭐')));
J.best=id=>LS.get('jmg:best:'+id,{});
J.win=({stars=3,msg='',title}={})=>{J._lp++;J.stopTimer();stars=Math.max(1,Math.min(3,stars));const b=J.best(cfg.id);if((b[J.level]||0)<stars){b[J.level]=stars;LS.set('jmg:best:'+cfg.id,b)}
  try{const d=new Date(),k='jmg:day:'+d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),a=LS.get(k,[]);if(!a.includes(cfg.id)){a.push(cfg.id);LS.set(k,a)}}catch(e){}
  J.sfx('win');confetti();
  modal([h('h2',null,title||J.pick(['Giỏi lắm! 🎉','Tuyệt vời! 🌟','Xuất sắc! 🏆','Quá đỉnh! 💪'])),starsEl(stars),h('div',{class:'body c',html:msg}),
    h('div',{class:'acts'},h('button',{class:'btn',onclick:J.newGame},'Ván mới'),
      J.level<levels.length-1?h('button',{class:'btn acc',onclick:()=>setLevel(J.level+1)},'Lên mức '+levels[J.level+1]):null,
      h('a',{class:'btn alt',href:'../index.html'},'Trang chủ'))])};
J.lose=({msg='',title}={})=>{J._lp++;J.stopTimer();J.sfx('lose');
  modal([h('h2',null,title||'Tiếc quá! 😅'),h('div',{class:'body c',html:msg}),
    h('div',{class:'acts'},h('button',{class:'btn',onclick:J.newGame},'Chơi lại'),h('a',{class:'btn alt',href:'../index.html'},'Trang chủ'))])};
J.help=()=>modal([h('h2',null,cfg.icon+' '+cfg.title),h('div',{class:'body',html:cfg.help}),h('div',{class:'acts'},h('button',{class:'btn',onclick:closeM},'Chơi thôi!'))]);
J.init=c=>{cfg=J.cfg=c;levels=c.levels||['Dễ','Vừa','Khó'];document.title=c.title+' – Jenny Math Games';
  J.level=Math.min(levels.length-1,LS.get('jmg:lv:'+c.id,0));
  const mute=h('button',{class:'hb',title:'Âm thanh',onclick:()=>{LS.set('jmg:mute',J.muted()?0:1);mute.style.opacity=J.muted()?.3:1}},'♪');mute.style.opacity=J.muted()?.3:1;
  document.body.append(
    h('header',{id:'bar'},h('a',{class:'hb',href:'../index.html',title:'Trang chủ'},'←'),h('div',{class:'ttl'},h('span',null,c.icon),h('span',null,c.title)),
      h('button',{class:'hb',title:'Ván mới',onclick:()=>J.newGame()},'↻'),h('button',{class:'hb',title:'Cách chơi',onclick:J.help},'?'),mute),
    h('div',{id:'bar2'},h('div',{class:'seg'},levels.map((l,i)=>h('button',{class:i===J.level?'on':'',onclick:()=>setLevel(i)},l))),h('div',{id:'stat'}),h('div',{id:'timer'})),
    h('main',{id:'stage'},J.board=h('div',{id:'board'}),h('div',{id:'toast'})));
  window.addEventListener('resize',fit);
  J.newGame();
  const PAL=['#F7DA21','#B4A8FF','#FFB86B','#9BD3A0','#A7D8FF','#F6A6C1','#E3E3E1','#C9E265'];let hs=0;for(const ch of c.id)hs=(hs*31+ch.charCodeAt(0))%997;
  const tag=(c.help.match(/<li>(.*?)<\/li>/)||['',''])[1].replace(/<[^>]+>/g,'');const sp=h('div',{class:'ov splash',style:'--c:'+PAL[hs%PAL.length]},h('a',{class:'x',href:'../index.html'},'←'),h('div',{class:'ic'},c.icon),h('h1',null,c.title),h('p',null,tag),
    h('button',{class:'btn',onclick:()=>{sp.remove();J.sfx('click')}},'Chơi'),h('button',{class:'btn alt',onclick:J.help},'Cách chơi'),h('small',null,'Clb Học Toán cùng Jenny'));document.body.append(sp)};
})();
/* Khung câu hỏi nhiều vòng: hỗ trợ trắc nghiệm 4 lựa chọn và nhập số */
J.hearts=n=>'❤️'.repeat(Math.max(0,n))+'🤍'.repeat(3-Math.max(0,n));
J.quiz=({B,rounds,make,units})=>{const h=J.h;let round=0,life=3;
  const st=()=>J.stat('Câu '+(round+1)+'/'+rounds+' · '+J.hearts(life));
  const after=(ok,why,info)=>{if(ok)J.sfx('ok');else{J.sfx('bad');life--}st();if(info&&why){info.className='tip';info.innerHTML=(ok?'✅ ':'❌ ')+why}
    setTimeout(()=>{if(!life)return J.lose({msg:'Bạn đã hết ❤️ ở câu '+(round+1)+'.'});round++;round<rounds?play():J.win({stars:life,msg:'Bạn trả lời xong '+rounds+' câu, còn '+life+' ❤️.'})},ok?(why?1400:700):(why?3200:1800))};
  function play(){B.innerHTML='';st();const Q=make(round);let lock=false;const info=h('div',{class:'tip mut',html:Q.hint||''});const top=[].concat(Q.view||[]).map(v=>typeof v=='string'?h('div',{html:v}):v);
    if(Q.opts){const bs=Q.opts.map(o=>{const e=h('button',{class:'opt'},h('span',{html:o}));e.onclick=()=>{if(lock)return;lock=true;if(o==Q.ans)e.classList.add('ok');else{e.classList.add('no');bs[Q.opts.indexOf(Q.ans)].classList.add('ok')}after(o==Q.ans,Q.why,info)};return e});
      B.append(...top,info,h('div',{class:'opts'},bs))}
    else{let s='';const bx=h('span',{class:'ibox'});const key=c=>{if(lock)return;if(c=='✔'){if(!s)return;lock=true;const ok=+s==Q.ans;bx.classList.add(ok?'ok':'no');bx.textContent=Q.ans+(Q.unit||'');return after(ok,Q.why,info)}
        s=c=='⌫'?s.slice(0,-1):s.length<5?(s+c).replace(/^0+(?=\d)/,''):s;bx.textContent=s};
      B.append(...top,h('div',{class:'row',style:{fontSize:'1.35em',fontWeight:900}},Q.label||'Đáp số:',bx,Q.unit||''),info,h('div',{style:{width:'18em'}},J.numpad(key,'1234567890⌫✔')))}}
  play()};
/* Vòng lặp cho game hành động: tự dừng khi sang ván mới, tạm dừng khi có cửa sổ */
J.loop=f=>{const id=J._lp;let last=performance.now();const step=t=>{if(id!==J._lp)return;const dt=Math.min(.05,(t-last)/1000);last=t;if(!document.querySelector('.ov'))f(dt);requestAnimationFrame(step)};requestAnimationFrame(step)};
J.float=(parent,txt,x,y,col)=>{const e=J.h('div',{class:'flt',style:{left:x+'em',top:y+'em',color:col||'#22A565'}},txt);parent.append(e);setTimeout(()=>e.remove(),800)};
J.swipe=(el,cb)=>{let sx,sy;el.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});el.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.max(Math.abs(dx),Math.abs(dy))<16)return;cb(Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'U':'D'))})};

/* Nét vẽ tay: bộ lọc làm viền "run run" + hiệu ứng khi chọn */
(function(){if(document.getElementById('wob'))return;const d=document.createElement('div');
const f=(id,fq,sc,seed,pad)=>`<filter id="${id}" x="-${pad}%" y="-${pad*1.5}%" width="${100+2*pad}%" height="${100+3*pad}%"><feTurbulence type="fractalNoise" baseFrequency="${fq}" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${sc}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
d.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+f('wob',.018,7,4,6)+f('wob2',.04,4,9,8)+f('wa',.035,5,1,8)+f('wb',.035,5,2,8)+f('wc',.035,5,3,8)+'</svg>';
(document.body||document.documentElement).append(d.firstChild);
const COL=['#E8553A','#F5C93A','#2F5DA8','#3F9B57','#B14FE0'];
document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('button,a,.o,.tile,.jw,.peg,.lane,.side,.w,.ap');if(!t||t.disabled)return;
  const s=document.createElement('div');s.className='spk';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';const n=7,r=Math.random()*50;
  for(let i=0;i<n;i++){const k=document.createElement('i');k.style.setProperty('--a',(r+i*360/n)+'deg');k.style.background=COL[(i+(r|0))%COL.length];s.append(k)}
  document.body.append(s);setTimeout(()=>s.remove(),480)},true)})();
