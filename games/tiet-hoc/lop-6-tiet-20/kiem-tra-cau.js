// Bộ kiểm tra đề tự động: node kt_cau.js <đường dẫn chung.js>
global.window={};global.location={search:'',protocol:'http:'};
require(require('path').resolve(process.argv[2]));
const T=window.T20;let n=0,loi=0;const dem={};
// kiểm tra độc lập một số dạng bằng cách đếm thật
function perms(a){if(a.length<2)return [a.join('')];const s=new Set();a.forEach((c,i)=>perms(a.filter((_,j)=>j!==i)).forEach(p=>s.add(c+p)));return [...s]}
for(let seed=1;seed<=3000;seed++){const lay=T.taoBoCau(seed);let tr='';
 for(let i=0;i<12;i++){const c=lay();n++;dem[c.d]=(dem[c.d]||0)+1;
  const bad=m=>{loi++;if(loi<15)console.log('LỖI',m,JSON.stringify(c))};
  if(c.o.length!==4)bad('không đủ 4 lựa chọn');
  if(new Set(c.o).size!==4)bad('lựa chọn trùng');
  if(!(c.a>=0&&c.a<4))bad('không có đáp án đúng');
  if(c.d===tr)bad('2 câu cùng dạng liền nhau');tr=c.d;
  if(c.o.some(x=>/^-|NaN|undefined|\./.test(x)))bad('số âm / lỗi');
  if(/undefined|NaN/.test(c.q))bad('đề lỗi');
  const dung=c.o[c.a];let m;
  if(c.d==='chu'){m=/thẻ chữ: (.+?)\. /.exec(c.q);if(perms(m[1].split(', ')).length!=dung)bad('chu sai')}
  if(c.d==='hang'){m=/xếp (\d)/.exec(c.q);if(perms('abcde'.slice(0,+m[1]).split('')).length!=dung)bad('hang sai')}
  if(c.d==='ga'){m=/cộng (\d+) con và (\d+)/.exec(c.q);let k=0,g0;for(let g=0;g<=+m[1];g++)if(2*g+4*(m[1]-g)==+m[2]){k++;g0=g}if(k!==1||g0!=dung)bad('ga sai')}
  if(c.d==='so'){m=/chữ số (.+?) lập được bao nhiêu số (chẵn )?có (\d)/.exec(c.q);const tap=m[1].split(', ');const kh=/khác nhau/.test(c.q);let k=0;
    for(let x=10**(m[3]-1);x<10**m[3];x++){const s=String(x);if([...s].every(d=>tap.includes(d))&&(!kh||new Set(s).size===s.length)&&(!m[2]||x%2===0))k++}if(k!=dung)bad('so sai')}
  if(c.d==='tay'&&/bắt tay|gặp nhau đúng/.test(c.q)){m=/(\d+) (bạn|đội)/.exec(c.q);let k=0;for(let a=0;a<m[1];a++)for(let b=a+1;b<m[1];b++)k++;if(k!=dung)bad('tay sai')}
  if(c.d==='cao'){const hon=[...c.q.matchAll(/(\S+) cao hơn (\S+)\./g)].map(x=>[x[1],x[2]]);const nhat=/cao nhất/.test(c.q);
    const ung=c.o.filter(t=>nhat?!hon.some(h=>h[1]===t):!hon.some(h=>h[0]===t));if(ung.length!==1||ung[0]!==dung)bad('cao sai')}
  if(c.d==='thu'&&/ngày nữa/.test(c.q)){const TH=['thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật'];m=/là (.+?)\. (\d+) ngày/.exec(c.q);if(TH[(TH.indexOf(m[1])+ +m[2])%7]!==dung.toLowerCase())bad('thu sai')}
 }}
console.log('Đã kiểm tra',n,'câu ·',loi,'lỗi ·',Object.keys(dem).length,'dạng');console.log(dem);
const lay=T.taoBoCau(20261231);for(let i=0;i<8;i++){const c=lay();console.log('•',c.q,'→',c.o.join(' | '),'✓',c.o[c.a])}
process.exit(loi?1:0);
