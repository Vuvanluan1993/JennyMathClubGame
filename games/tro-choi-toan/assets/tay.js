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
