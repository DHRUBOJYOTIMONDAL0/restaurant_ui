/* Red Lantern – interactions: hero table, own table, reel, offers, menu book, wipe, nights, booking */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fm=n=>'₹'+n.toLocaleString('en-IN');
function img(){$$('[data-i]').forEach(e=>e.src=IMG[e.dataset.i]);$$('[data-b]').forEach(e=>e.style.backgroundImage=`url(${IMG[e.dataset.b]})`)}
const HERO=['xlb','won','kp','grn','duck','dan','fr','man'].map(i=>DISH.find(d=>d[0]==i));
/* hero */
let cur=2,tr=0,mob=matchMedia('(max-width:820px)');const tbl=$('#tbl');
const ang=i=>i*360/8;
HERO.forEach((d,i)=>{const e=document.createElement('div');e.className='dish';e.innerHTML=`<img data-i="${d[6]}" alt="${d[1]}">`;e.onclick=()=>i==cur?openM(d):go(i);tbl.appendChild(e)});
$('#hd').innerHTML=HERO.map(()=>'<i></i>').join('');
function place(){const face=mob.matches?270:180;tr=face-ang(cur);tbl.style.transform=`rotate(${tr}deg)`;
 $$('.dish').forEach((e,i)=>{const a=ang(i)*Math.PI/180;e.style.left=(50+36*Math.cos(a))+'%';e.style.top=(50+36*Math.sin(a))+'%';e.style.transform=`translate(-50%,-50%) rotate(${-tr}deg)`;e.classList.toggle('act',i==cur)})}
function go(i){cur=(i+8)%8;const d=HERO[cur];place();const w=d[1].split(' ');$('#hname').innerHTML=w.slice(0,-1).join(' ')+'<em>'+w.slice(-1)+'</em>';$('#hdesc').textContent=d[4];$('#hp').textContent=fm(d[3]);$('#hc').textContent=d[2];$('#hn').textContent=String(cur+1).padStart(2,'0')+' / 08';$$('#hd i').forEach((x,k)=>x.classList.toggle('on',k==cur))}
$('#pv').onclick=()=>go(cur-1);$('#nx').onclick=()=>go(cur+1);$('#hv').onclick=()=>openM(HERO[cur]);mob.onchange=place;
let sx=null;tbl.addEventListener('pointerdown',e=>sx=e.clientX);addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)go(cur+(e.clientX<sx?1:-1));sx=null});
setInterval(()=>{if(!document.hidden&&!$('#md').classList.contains('on')&&scrollY<innerHeight)go(cur+1)},6000);
function openM(d){$('#mi').src=IMG[d[6]];$('#mc').textContent=d[2];$('#mn').textContent=d[1];$('#mdsc').textContent=d[4];$('#mp').textContent=fm(d[3]);$('#md').classList.add('on')}
$('#mx').onclick=()=>$('#md').classList.remove('on');$('#md').onclick=e=>{if(e.target.id=='md')$('#md').classList.remove('on')};
/* open now */
{const h=new Date().getHours()+new Date().getMinutes()/60,day=new Date().getDay();$('#ot').textContent=(day!=2&&h>=12&&h<23.5)?'Open now · until 23:30':(day==2?'Closed today · opens Wed 12:00':'Closed · opens 12:00')}
/* own table */
let tab=0,ord={};
$('#tabs').innerHTML=TABS.map((t,i)=>`<button data-t="${i}">${t}</button>`).join('');
$('#tabs').onclick=e=>{if(e.target.dataset.t){tab=+e.target.dataset.t;rl()}};
function rl(){$$('#tabs button').forEach((b,i)=>b.classList.toggle('on',i==tab));
 $('#list').innerHTML=DISH.filter(d=>d[2]==TABS[tab]).map(d=>`<div class="li"><img data-i="${d[6]}" alt=""><div><h3>${d[1]}<i class="v ${d[5]?'g':'n'}"></i></h3><p>${d[4]}</p></div><span class="pr">${fm(d[3])}</span><button class="pl" data-a="${d[0]}" aria-label="Add ${d[1]}">+</button></div>`).join('');img()}
$('#list').onclick=e=>{const a=e.target.dataset.a;if(a){ord[a]=(ord[a]||0)+1;ru()}};
$('#clr').onclick=()=>{ord={};ru()};
function ru(){const ks=Object.keys(ord);$('#rd').innerHTML=ks.map((k,i)=>{const d=DISH.find(x=>x[0]==k),n=ks.length,z=[0,40,34,34,32,30,28,26,24,22,20][n],a=(i*360/n-90)*Math.PI/180,r=n==1?0:50-z/2-5;return`<div class="p" style="width:${z}%;left:${50+r*Math.cos(a)-z/2}%;top:${50+r*Math.sin(a)-z/2}%"><img src="${IMG[d[6]]}" alt="">${ord[k]>1?`<b>×${ord[k]}</b>`:''}</div>`}).join('');
 let t=0,n=0;$('#tl').innerHTML=ks.length?ks.map(k=>{const d=DISH.find(x=>x[0]==k);t+=d[3]*ord[k];n+=ord[k];return`<div><span>${ord[k]>1?ord[k]+' × ':''}${d[1]}</span><b>${fm(d[3]*ord[k])} <button class="pl" style="width:24px;height:24px;border:1px solid #0003;border-radius:50%;background:none;color:inherit" data-r="${k}">−</button></b></div>`}).join(''):'<span style="color:var(--mut)">Tap + to place dishes.</span>';
 $('#tt').textContent=fm(t);$('#ic').textContent=n+' item'+(n==1?'':'s');window.PO=n?n+' items · '+fm(t):''}
$('#tl').onclick=e=>{const r=e.target.dataset.r;if(r){if(--ord[r]<=0)delete ord[r];ru()}};
$('#ob').onclick=()=>{upd();location.hash='book'};
/* combos */
$('#combos').innerHTML=[['k1','Chef\'s pick','Steamer','4.9','3.8K','Dim Sum Party Box','4 baskets · 2 teas · for 2',2180,1690],['k2','Signature','Roast','4.9','2.1K','Roast Duck Feast','Half duck · fried rice · 2 cocktails',3450,2750],['k3','Date night','Wok','4.8','1.6K','Wok & Spritz for Two','2 wok mains · noodles · 2 spritz',2690,2190],['k4','Group','Sharing','5.0','940','Sunset Table for Six','Hotpot · 6 mains · pitcher',8900,6990]].map(c=>`<div class="cb"><div class="im" data-b="${c[0]}"><span class="tag">${c[1]}</span><span class="rt">${c[3]} ★ | ${c[4]}</span></div><div class="bd"><h3>${c[5]}</h3><div class="s">${c[6]}</div><div class="pp"><s>${fm(c[7])}</s><b>${fm(c[8])}</b><span class="sv">Save ${fm(c[7]-c[8])}</span></div><a class="btn" href="#book">Book this →</a></div></div>`).join('');
/* strips */
const SN=['Roast duck','Dim sum','Wok station','Hand-pulled noodles','Oolong service','Sichuan pantry','Dumpling bar','The bar','Long tables'];
$('#strips').innerHTML=SN.map((n,i)=>`<div class="st${i==1?' on':''}" data-b="s${i+1}"><span>${n}</span></div>`).join('');
$$('.st').forEach(s=>{const o=()=>{$$('.st').forEach(x=>x.classList.toggle('on',x==s))};s.onmouseenter=o;s.onclick=o});
/* cocktails */

$('#trk').innerHTML=CK.map((c,i)=>`<div class="cc" data-b="${c[2]}"><span class="n">0${i+1}</span><div class="t"><h3>${c[0]}</h3><p>${c[1]}</p></div></div>`).join('');
const rb=['Negroni','Lychee Spritz','Champagne Nights','Sunset Sessions','Neon Fridays','Sichuan Rita'].map(x=>x+'<i>◆</i>').join('');$('#rib').innerHTML=rb.repeat(4);
const words=['Wildly','Seriously','Deliciously'];let wi=0,ci=0,del=0;const big=$('#big');
setInterval(()=>{const w=words[wi];if(!del){ci++;if(ci>=w.length){del=1}}else{ci--;if(ci<=0){del=0;wi=(wi+1)%3}}big.textContent=(w.slice(0,ci)||'')+' ';if(ci<=0)big.textContent='Delicious.'},140);
const rl2=$('#cocktails'),trk=$('#trk');let rx=0;
function reel(){const r=rl2.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){return}const span=r.height-innerHeight,p=Math.min(1,Math.max(0,-r.top/span)),mx=Math.max(0,trk.scrollWidth-innerWidth+60),t=-p*mx;rx+=(t-rx)*.12;trk.style.transform=`translateX(${rx}px)`;const w=(t-rx)*.03;$$('.cc').forEach(c=>c.style.transform=`rotate(${Math.max(-6,Math.min(6,w))}deg)`);$('#pb').style.width=p*100+'%';$('#pn').textContent=String(Math.min(8,Math.floor(p*8)+1)).padStart(2,'0')+' / 08'}
(function l(){reel();requestAnimationFrame(l)})();
/* offers */
let si=0;
$('#sl').innerHTML=OF.map((o,i)=>`<div class="sd"><div><div class="sc">${o[0]}</div><h3>${o[1]}<em>${o[2]}</em></h3><p style="font-family:Anton;letter-spacing:.04em;color:#fff;font-size:1.2rem;margin:10px 0 18px">${o[3]}</p><a class="btn" href="#book">Order now</a></div><div class="im" data-b="${o[5]}"></div><div class="sv2"><div>${o[4].replace(/(\d+%|₹\d+)/,'<b>$1</b>')}</div></div></div>`).join('')+'<button class="arr" style="left:12px" id="sp1">‹</button><button class="arr" style="right:12px" id="sn1">›</button>';
$$('.sd').forEach(e=>e.style.backgroundImage='');$('#sdt').innerHTML=OF.map((_,i)=>`<i data-d="${i}"></i>`).join('');
function ss(i){si=(i+OF.length)%OF.length;$$('.sd').forEach((e,k)=>e.classList.toggle('on',k==si));$$('#sdt i').forEach((e,k)=>e.classList.toggle('on',k==si))}
$('#sp1').onclick=()=>ss(si-1);$('#sn1').onclick=()=>ss(si+1);$('#sdt').onclick=e=>{if(e.target.dataset.d)ss(+e.target.dataset.d)};setInterval(()=>ss(si+1),5500);
/* book menu */

const mobB=matchMedia('(max-width:760px)'),pn=n=>String(n).padStart(2,'0');
const LIST=(c,pg)=>`<div class="pg"><div class="hd2"><span class="cn">${c[1]}</span><div><div class="eyebrow" style="font-size:.7em">${c[2]}</div><h4>${c[0]}</h4></div></div><div class="tgl">${c[3]}</div>${c[5].map(i=>`<div class="it"><h5>${i[0]}<i class="v ${i[3]?'g':'n'}"></i></h5><i class="dl"></i><b>${fm(i[2])}</b></div><span class="sub">${i[1]}</span>`).join('')}<small class="lg"><i class="v g" style="margin:0 .3em 0 0"></i>Veg &nbsp;<i class="v n" style="margin:0 .3em 0 0"></i>Non-veg · ₹, taxes extra</small><em class="pnum r">${pn(pg)}</em></div>`;
const PHOTO=(c,pg)=>`<div class="pg"><img class="ph" style="height:46%" data-i="${c[4]}" alt=""><div class="cn" style="margin-top:.5em">${c[1]}</div><div class="eyebrow" style="font-size:.7em">${c[2]}</div><h4>${c[0]}</h4><p>${c[3]}.</p><div class="mini">${c[5].length} dishes · cooked to order</div><em class="pnum l">${pn(pg)}</em></div>`;
const WEL=`<div class="pg"><img class="ph" data-i="book" alt=""><div class="cn" style="margin-top:.4em">镬气</div><h4>Welcome to <em>Red Lantern</em></h4><p>Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.</p><div class="toc">${CH.slice(1,6).map((x,i)=>`<div><span>${x[1]}</span><span>${x[0]}</span><b>${pn(3+i*2)}</b></div>`).join('')}</div><em class="pnum l">02</em></div>`;
const COV='<div class="cov"><div class="an">THE<br>WOK</div><div class="cs">Chinese kitchen by the sea</div><div class="cs2">Menu</div><div class="hint2">Scroll or tap to open</div></div>';
const CLOSE='<div class="pg" style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center"><div class="cn" style="font-size:4em">谢谢</div><h4>Thank you</h4><p>Reserve a table and taste the fire.</p><a class="btn" href="#book" style="background:var(--red);color:#fff;font-size:.8em">Book a table →</a></div>';
let LF=[],P=0,T=0;const ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function goTo(k){k=Math.max(0,Math.min(7,k));const s=$('#menu'),top=s.getBoundingClientRect().top+scrollY,sp=s.offsetHeight-innerHeight;scrollTo({top:top+k/7*sp+(k==0?0:2),behavior:'smooth'})}
function bookInit(){const f=[[COV,WEL]];for(let i=1;i<=6;i++)f.push([LIST(CH[i],2*i+1),i<6?PHOTO(CH[i+1],2*i+2):CLOSE]);
 $('#bk').innerHTML='<div class="bc"><div class="cs">Thank you<br>for dining<br>at Red Lantern</div></div>'+f.map((x,i)=>`<div class="lf"><div class="fc f">${x[0]}<div class="sh"></div></div><div class="fc b">${x[1]}<div class="sh"></div></div></div>`).join('');
 LF=$$('#bk .lf');img();
 $('#ch').innerHTML='<button class="circ" id="bp" aria-label="Previous page">←</button>'+CH.map((c,i)=>`<button data-c="${i}">${c[0]}</button>`).join('')+'<button class="circ" id="bn" aria-label="Next page">→</button>';
 $('#ch').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='bp')goTo(Math.round(T)-1);else if(b.id=='bn')goTo(Math.round(T)+1);else if(b.dataset.c)goTo(+b.dataset.c)};
 $('#bk').onclick=e=>{if(e.target.closest('a'))return;const r=$('#bk').getBoundingClientRect();goTo(Math.round(T)+(e.clientX>r.left+r.width/2?1:-1))};
 (function lp(){const s=$('#menu'),r=s.getBoundingClientRect();if(r.bottom>-200&&r.top<innerHeight+200){T=Math.max(0,Math.min(7,-r.top/(r.height-innerHeight)*7));P+=(T-P)*.12;if(Math.abs(T-P)<.002)P=T;
  LF.forEach((l,i)=>{const t=Math.max(0,Math.min(1,P-i)),e=ez(t),sn=Math.sin(Math.PI*t);l.style.transform=t==0?'none':`perspective(2400px) translateY(${-.5*sn}px) rotateY(${-180*e}deg)`;l.style.zIndex=t>=.5?i:30-i;const sh=(.38*sn).toFixed(3);l.children[0].lastChild.style.opacity=sh;l.children[1].lastChild.style.opacity=sh;l.style.pointerEvents=t>0&&t<1?'none':''});
  const c=Math.max(0,Math.min(1,P)),sf=mobB.matches?-25:-25*(1-c)+25*Math.max(0,Math.min(1,P-6));$('#bk').style.transform=`translateX(${sf}%)`;
  const k=Math.round(Math.min(P,6));$$('#ch button[data-c]').forEach((b,i)=>b.classList.toggle('on',i==k))}
  requestAnimationFrame(lp)})()}
/* wipe */
$('#rg').oninput=e=>{const v=e.target.value;$('.wipe .top').style.clipPath=`inset(0 ${100-v}% 0 0)`;$('#hdl').style.left=v+'%'};
/* nights */

const nh=NT.map(n=>`<div class="nc"><div class="im" data-b="${n[2]}"><span class="tg">${n[1]}</span></div><div class="tt"><h3>${n[0]}</h3><span class="ar">↗</span></div><div class="dd"><div><span>When</span><b>${n[3]}</b></div><span>${n[4]}</span></div></div>`).join('');$('#ns').innerHTML=nh+nh;
$('#ns').onclick=e=>{const c=e.target.closest('.nc');if(!c)return;const w=c.classList.contains('on');$$('.nc').forEach(x=>x.classList.remove('on'));if(!w)c.classList.add('on');$('#ns').classList.toggle('p',!w)};
/* booking */
const TM=['12:00','13:30','15:00','17:45','19:00','20:30','22:00'],ZN=[['Bar counter','c1'],['Terrace','s8'],['Lounge','n1'],['Sunset deck','n3']];let B={d:null,t:null,z:null,g:2};
const dd=[];for(let i=0;i<8;i++){const x=new Date();x.setDate(x.getDate()+i);dd.push(x)}
$('#bd').innerHTML=dd.map((x,i)=>`<button data-d="${i}" ${x.getDay()==2?'disabled':''}>${x.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}</button>`).join('');
$('#bt').innerHTML=TM.map(t=>`<button data-t="${t}">${t}</button>`).join('');
$('#bz').innerHTML=ZN.map((z,i)=>`<div class="zn" data-z="${i}" data-n="${z[0]}" data-b="${z[1]}"></div>`).join('');
function upd(){$('#td').textContent=B.d!=null?dd[B.d].toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}):'—';$('#tm').textContent=B.t||'—';$('#tg').textContent=B.g;$('#tz').textContent=B.z!=null?ZN[B.z][0]:'—';$('#gn').textContent=B.g;$('#tpo').style.display=window.PO?'flex':'none';$('#tpv').textContent=window.PO||'';
 $$('#bd button').forEach(b=>b.classList.toggle('on',+b.dataset.d===B.d));$$('#bt button').forEach(b=>b.classList.toggle('on',b.dataset.t===B.t));$$('.zn').forEach(z=>z.classList.toggle('on',+z.dataset.z===B.z))}
$('#bd').onclick=e=>{if(e.target.dataset.d)B.d=+e.target.dataset.d;upd()};$('#bt').onclick=e=>{if(e.target.dataset.t)B.t=e.target.dataset.t;upd()};$('#bz').onclick=e=>{const z=e.target.closest('.zn');if(z)B.z=+z.dataset.z;upd()};
$('#gm').onclick=()=>{B.g=Math.max(1,B.g-1);upd()};$('#gp').onclick=()=>{B.g=Math.min(20,B.g+1);upd()};
$('#rq').onclick=()=>{const m=[];if(B.d==null)m.push('date');if(!B.t)m.push('time');if(B.z==null)m.push('seat zone');if(!$('#nm').value.trim())m.push('name');if(!/^[+\d\s-]{7,}$/.test($('#ph').value.trim()))m.push('valid phone');
 if(m.length){$('#er').textContent='Please add: '+m.join(', ');return}$('#er').textContent='';$('#stp').style.display='block';$('#rq').textContent='Requested ✓'};
/* ticker + nav */
const tk=['Sunset tables open from 5:45 PM','Private beach cabanas for celebrations','Tea pairing menu now pouring','Live wok station every evening','Dim sum brunch · Saturday & Sunday'].map(t=>`<span>✦</span>${t}`).join('');$('#tk').innerHTML=tk.repeat(4);
const sec=['home','cocktails','menu','kitchen'].map(i=>[i,document.getElementById(i)]);
addEventListener('scroll',()=>{let a='home';sec.forEach(([i,e])=>{if(e.getBoundingClientRect().top<innerHeight*.4)a=i});$$('nav a:not(.btn)').forEach(x=>x.classList.toggle('on',x.getAttribute('href')=='#'+a))},{passive:true});
img();go(2);rl();ru();bookInit();upd();
