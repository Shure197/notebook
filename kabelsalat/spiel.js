/* Kabelsalat – Ablauf, Steuerung, Anzeige */
'use strict';
{const $=s=>document.querySelector(s),KEY='kabelsalat-3d',txt=(e,s)=>{if(e.textContent!==s)e.textContent=s};
const P={p:pol(0,15.6),yaw:Math.PI/2,pit:-.06,geh:0},halt=[];let an=false,zeit=0,fahrt=false,ziel=null,mini=null,spritzt=false,druck=false,dreh=false,W=800,H=400,flussT=0,gesteckt=0,cloud=null,naechste=null;
const farbe=c=>'#'+c.toString(16).padStart(6,'0');
/* Ton */
let AC;const ton=(f,d=.09,t='triangle',g=.12,to=f,w=0)=>{if(S.mute||!AC||AC.state!=='running')return;const z=AC.currentTime+w,o=AC.createOscillator(),a=AC.createGain();o.type=t;o.frequency.setValueAtTime(f,z);o.frequency.exponentialRampToValueAtTime(to,z+d);a.gain.setValueAtTime(g,z);a.gain.exponentialRampToValueAtTime(.001,z+d);o.connect(a).connect(AC.destination);o.start(z);o.stop(z+d)};
const audio=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume().catch(()=>{})}catch{}};
const kl={greif:()=>ton(260,.07,'sine',.1,420),steck:()=>{ton(150,.05,'square',.08,80);ton(420,.09,'triangle',.12,430,.03)},zip:()=>{ton(300,.5,'sawtooth',.035,1500);[523,659,784].forEach((f,i)=>ton(f*(1+fluss*.5),.14,'triangle',.12,f*(1+fluss*.5),.42+i*.06))},nein:()=>ton(150,.13,'square',.05,90),kauf:()=>[523,659,880].forEach((f,i)=>ton(f,.1,'triangle',.11,f,i*.06)),gross:()=>[392,523,659,784,1047].forEach((f,i)=>ton(f,.24,'triangle',.13,f,i*.1)),tick:()=>ton(700,.03,'square',.04)};
let tT=0,gT=0;const toast=s=>{const e=$('#toast');e.textContent=s;e.style.opacity=1;tT=2.4},gross=(a,b='')=>{const e=$('#gross');e.textContent=a;const s=document.createElement('small');s.textContent=b;e.append(s);e.style.opacity=1;gT=3.6};
/* Zustand */
function speicher(){S.t=Date.now();let k='';for(const c of kabel)k+=c.st===3?1:0;S.kap=k;S.staub=racks.map(r=>Math.round(r.staub*99));S.ok=racks.map(r=>r.kaputt?1:0).join('');const s=JSON.stringify(S);try{localStorage.setItem(KEY,s)}catch{}return s}
let cb=false;async function wolke(){if(!cloud||cb)return;cb=true;try{await cloud.set({save:speicher()})}catch{}cb=false}
const gueltig=o=>o&&o.v===3&&isFinite(o.b)&&o.lv;
function lade(o){S={...neu(),...(o||{})};halt.length=0;flug.splice(0).forEach(f=>{szene.remove(f.sl.m,f.im)});drops.concat(trassen).forEach(d=>d.leer());racks.forEach((r,i)=>{r.pay=r.n=0;r.staub=(S.staub?.[i]||0)/99;r.kaputt=S.ok?S.ok[i]==='1':r.start});S.done=0;
 for(const c of kabel){c.st=S.kap&&S.kap[c.i]==='1'?3:0;c.p[0]=c.p[1]=0;if(c.st===3){verlege(c,false);zaehle(c)}}drops.concat(trassen).forEach(d=>d.fertig());haufenNeu();racks.forEach(rackFarbe);bots.forEach(b=>szene.remove(b.G));bots.length=0;roboLegen();botsPruefen();helligkeit(S.done/KABEL);
 if(o)weg0(Math.max(0,(Date.now()-S.t)/1000));S.t=Date.now()}
function zaehle(c){S.done++;const v=ARTEN[c.art].v/2;for(const p of[c.a,c.b]){const r=rackVon(p);r.pay+=v;r.n++}}
function weg0(s){const v=rate()*Math.min(s,(4+4*L('nacht'))*3600)*.5;if(s<60||v<1)return;verdiene(v);modal('Willkommen zurück',`Dein Netz lief weiter und hat ${fmt(v)} verdient.`,[['Weiter',()=>{}]])}
/* Kabel in der Hand */
const enden=c=>[c.a,c.b].filter((_,e)=>!c.p[e]);
function nimm(id,still){const c=kabel[id];if(c.st!==0)return false;ausHaufen(id);c.st=1;const h=haufen[c.haufen];const an=h.G.position.clone().lerp(P.p,.45).setY(.08);halt.push({c,spur:[an]});if(!still)kl.greif();
 return true}
function greife(id){if(halt.length>=tragkraft()){toast(tragkraft()>1?'Deine Hände sind voll':'Du kannst nur 1 Kabel tragen. Steck es erst ein');kl.nein();return}
 const c=kabel[id],auf=()=>{if(!nimm(id))return;let n=Math.min(mitzug(),tragkraft()-halt.length);if(n>0){const R=rackVon(c.a),H=haufen[c.haufen],l=H.slots.filter(x=>x>=0).concat(H.q).map(i=>kabel[i]).filter(k=>!racks.find(r=>r===rackVon(k.a)).kaputt&&!rackVon(k.b).kaputt);const w=k=>{const r=rackVon(k.a);return r.row===R.row&&L('magnet')?0:r.sek===R.sek?1:9};l.map(k=>[w(k),k]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).slice(0,n).forEach(x=>nimm(x[1].i,true))}ziele()};
 if(c.knoten&&!(S.lv.spray&&(id*37%100)<L('spray')*25))spiele('Knoten lösen',1,()=>{c.knoten=false;auf()});else auf()}
function lege(){const h=halt.pop();if(!h)return;h.c.st=0;h.c.p[0]=h.c.p[1]=0;inHaufen(h.c.i);kl.greif();ziele()}
function stecke(h,e){const c=h.c,p=e?c.b:c.a;c.p[e]=1;const pos=portPos(p,.6);funken(pos,rackVon(p).col,c.p[1-e]?30:12,.7);
 if(c.p[0]&&c.p[1]){halt.splice(halt.indexOf(h),1);fertig(c,h.spur.concat(P.p.clone().setY(.9),pos),e)}else{h.spur=[pos.clone(),pos.clone().addScaledVector(rackVon(p).nv,.35).setY(.1)];kl.steck()}ziele()}
function fertig(c,spur,e){c.st=3;zaehle(c);if(!e)spur=spur.slice().reverse();schnapp(c,spur);for(const p of[c.a,c.b]){const r=rackVon(p);rackFarbe(r);if(r.n===PORTS){funken(r.C.clone().setY(2),r.col,60,1.4);gross(`Schrank ${r.code} ist voll`,`${r.name} läuft wieder`);kl.gross()}}
 if(e!==undefined){kl.zip();gesteckt++;if(L('serie')){fluss=Math.min(.2*L('serie'),fluss+.04+.02*L('serie'));flussT=14}}
 helligkeit(S.done/KABEL);const pr=S.done/KABEL*100;while(S.etappe<ETAPPEN.length&&pr>=ETAPPEN[S.etappe][0]){const v=rate()*60;verdiene(v);gross(ETAPPEN[S.etappe][1],'Bonus: '+fmt(v));kl.gross();S.etappe++}
 if(S.done===KABEL&&!S.ende){S.ende=1;frei();modal('Das Internet ist zurück!','Alle 2.000 Kabel stecken. Du kannst dich weiter umsehen oder im Menü eine neue Halle beginnen.',[['Weiter',()=>{}]])}}
/* Minispiel: halten und im Grünen loslassen */
function spiele(t,n,ok){mini={t,n,ok,v:0,z:.45+Math.random()*.38,h:false};$('#mini').hidden=false}
const breit=()=>.15+.045*L('ruhe');
function miniLauf(dt){if(!mini)return;if(mini.h){mini.v+=dt*.85;if(mini.v>1){mini.v=0;mini.h=false;kl.nein();toast('Zu spät losgelassen')}}
 const w=v=>-Math.PI/2+v*TAU,q=(r,v)=>`${85+Math.cos(w(v))*r} ${85+Math.sin(w(v))*r}`;$('#mz').setAttribute('d',`M${q(66,mini.z)}A66 66 0 0 1 ${q(66,Math.min(.999,mini.z+breit()))}`);$('#mn').setAttribute('d',`M${q(50,mini.v)}L${q(82,mini.v)}`);txt($('#mt'),mini.n>1?String(mini.n):'');txt($('#mini p'),mini.t+': halten, im Grünen loslassen')}
function miniLos(){const m=mini;if(!m||!m.h)return;m.h=false;if(m.v>=m.z&&m.v<=m.z+breit()){kl.steck();if(--m.n<=0){mini=null;$('#mini').hidden=true;m.ok();return}m.z=.35+Math.random()*.45}else{kl.nein();if(m.v>.06)toast('Knapp daneben, noch mal')}m.v=0}
/* Zielen */
const auge=()=>V(P.p.x,1.66,P.p.z),blick=(x=0,y=0)=>V(x,y,.5).unproject(kam).sub(kam.position).normalize();
function schau(d,tipp){const o=auge();let best=null;
 const rp=robo&&!S.robo&&robo.G.position;if(rp&&Math.hypot(rp.x-o.x,rp.z-o.z)<3.4){const v=rp.clone().setY(.5).sub(o).normalize();if(v.dot(d)>.86)return{k:'robo'}}
 {const v=automat.position.clone().setY(1.2).sub(o),l=v.length();if(l<3&&v.normalize().dot(d)>.88)return{k:'kaffee'}}
 for(let w=0;w<20;w++){const r0=racks[w*5],f=r0.C.clone().addScaledVector(r0.nv,.5).sub(o),dn=d.dot(r0.nv);if(dn>=-.05)continue;const s=f.dot(r0.nv)/dn;if(s<=0||s>4.2||best&&s>best.s)continue;const h=o.clone().addScaledVector(d,s),q=h.dot(ACH[r0.sek].o)-RI;if(q<0||q>=6.5||h.y<0||h.y>2.6)continue;const k=q/RB|0,r=racks[w*5+k];best={k:'rack',s,r,x:(q-RB*(k+.5))*r.f,y:h.y}}
 if(best)return best;
 let m=tipp?.17:.11,g=null;for(const H of haufen){if(!H.n)continue;const hd=Math.hypot(H.G.position.x-o.x,H.G.position.z-o.z);if(hd>HW*H.s*1.3+3.2)continue;let nah=null,nm=9;for(let i=0;i<H.p.length;i++){const p=H.p[i];if(!p)continue;const v=p.clone().multiplyScalar(H.s).add(H.G.position).sub(o),l=v.length();if(l>4)continue;const a=v.normalize().angleTo(d);if(a<nm){nm=a;nah={k:'kabel',id:H.slots[i>>1],pos:p.clone().multiplyScalar(H.s).add(H.G.position)}}}
  if(nah){const zumH=H.G.position.clone().setY(.4).sub(o).normalize().angleTo(d);if(nm<m||zumH<.55&&nm<.42){if(!g||nm<g.nm)g={...nah,nm}}}}return g}
function passt(r){const l=[];for(const h of halt)[h.c.a,h.c.b].forEach((p,e)=>{if(!h.c.p[e]&&rackVon(p)===r)l.push({h,e,p})});return l}
function deute(z){ // was die Aktion hier täte
 if(!z)return null;if(z.k==='robo')return{t:L('schluessel')?'Roboter reparieren':'Ein kaputter Roboter! Du brauchst den Schraubenschlüssel',b:'Reparieren',ja:!!L('schluessel')};
 if(z.k==='kaffee')return{t:`Kaffee: 90 Sekunden schneller laufen, ${fmt(kaffeePreis())}`,b:'Kaufen',ja:S.b>=kaffeePreis()&&koffein<=0};
 if(z.k==='kabel'){const c=kabel[z.id];return{t:`${ARTEN[c.art].n}: ${portName(c.a)} und ${portName(c.b)}${c.knoten?', verknotet':''}`,b:'Greifen',ja:halt.length<tragkraft(),pos:z.pos}}
 const r=z.r,l=passt(r);if(r.kaputt)return{t:L('schluessel')?`${r.code} ist defekt`:`${r.code} ist defekt. Du brauchst den Schraubenschlüssel`,b:'Reparieren',ja:!!L('schluessel')};
 if(l.length){let b=null,bd=[.16,.3,9,9][L('licht')];for(const x of l){const q=x.p%40,d=Math.hypot(z.x-(q%5-2)*.215,z.y-(1.98-(q/5|0)*.19));if(d<bd){bd=d;b=x}}if(b)return{t:`Einstecken in ${portName(b.p)}`,b:'Stecken',ja:true,x:b,l,pos:portPos(b.p,.53)};return{t:`Such Port ${l.map(x=>x.p%40+1).join(' oder ')}`,b:'Stecken',ja:false}}
 if(r.staub>.12&&L('wasser'))return{t:`${r.code} ist staubig: gedrückt halten`,b:'Putzen',ja:true,putz:r};
 if(halt.length)return{t:`Das ist ${r.code}. Du suchst ${[...new Set(halt.flatMap(h=>enden(h.c).map(p=>rackVon(p).code)))].slice(0,4).join(', ')}`,b:'Stecken',ja:false};
 return{t:`${r.name}, ${TYPEN[r.typ].n}-Schrank: ${r.n} von 40${r.staub>.12?', staubig':''}`,b:'Greifen',ja:false}}
const kaffeePreis=()=>Math.max(2e4,rate()*12);
function tu(z){if(mini){mini.h=true;return}z=z||schau(blick());const d=deute(z);if(!d)return;if(!d.ja){if(z.k!=='rack'||z.r.kaputt||halt.length){toast(d.t);kl.nein()}return}fahrt=false;
 if(z.k==='robo')spiele('Roboter reparieren',4,()=>{S.robo=1;roboAn();gross('Roboter einsatzbereit','Er verlegt ab jetzt selbstständig Kabel');kl.gross();speicher()});
 else if(z.k==='kaffee'){S.b-=kaffeePreis();koffein=90;kl.kauf();toast('Kaffee: 90 Sekunden schneller')}
 else if(z.k==='kabel')greife(z.id);
 else if(z.r.kaputt)spiele('Schrank '+z.r.code,4-L('schluessel'),()=>repariere(z.r));
 else if(d.putz)spritzt=true;
 else if(L('licht')>=3)d.l.slice().forEach(x=>halt.includes(x.h)&&stecke(x.h,x.e));else stecke(d.x.h,d.x.e)}
function repariere(r,still){r.kaputt=false;rackFarbe(r);S.rep++;const v=Math.max(1.5e5,rate()*25);verdiene(v);if(!still){funken(r.C.clone().addScaledVector(r.nv,.6).setY(1.3),0xffd070,40);toast(`${r.code} läuft wieder: +${fmt(v)}`);kl.kauf()}ziele()}
function lass(){druck=false;spritzt=false;if(mini)miniLos()}
/* Wegweiser */
function ziele(){naechste=null;let b=1e9;for(const h of halt)for(const p of enden(h.c)){const r=rackVon(p);if(r.kaputt&&!L('schluessel'))continue;const d=r.C.distanceTo(P.p);if(d<b){b=d;naechste={r,p}}}karte()}
const FORM=n=>{const q=[];const g={beginPath(){},moveTo(){},closePath(){},lineTo:(x,y)=>q.push(x.toFixed(1)+','+y.toFixed(1)),arc(){q.k=1},rect(){q.push('2,2','18,2','18,18','2,18')}};formPfad(g,n,10,10,9);return q.k?'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="9"/></svg>':`<svg viewBox="0 0 20 20"><polygon points="${q.join(' ')}"/></svg>`};
let nahR=null;function karte(){$('#karte').innerHTML=halt.slice(-5).map(({c})=>{const e=(p,d)=>d?`<s>${portName(p)}</s>`:`<b>${portName(p)}</b>`,n=c.p[0]?c.b:c.a;return`<div style="--c:${farbe(rackVon(n).col)}" class="${nahR&&enden(c).some(p=>rackVon(p)===nahR)?'nah':''}">${FORM(form(n))}${e(c.a,c.p[0])}<small>und</small>${e(c.b,c.p[1])}</div>`}).join('')+(halt.length>5?`<div style="--c:#888"><small>und ${halt.length-5} weitere</small></div>`:'')}
/* Roboter */
const bots=[];let robo=null;
function roboLegen(){if(robo)szene.remove(robo.G);robo={art:'k',G:mensch(),z:'warte',t:0};if(S.robo){robo.G.position.copy(pol(.63,16));roboAn()}else{const a=TAU/10+TAU/5*2;robo.G.position.copy(pol(a,WAND-1.35,-.62));robo.G.rotation.set(0,-a-Math.PI/2,0);robo.G.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));robo.G.userData.gl.forEach((g,i)=>g.rotation.x=i<2?-.35:-1.45+i*.05);robo.G.userData.ko.rotation.set(.35,0,.4)}}
function roboAn(){const G=robo.G;G.position.y=0;G.rotation.set(0,0,0);G.userData.gl.forEach(g=>g.rotation.x=0);G.userData.ko.rotation.set(0,0,0);if(!bots.includes(robo))bots.push(robo)}
function botsPruefen(){for(const[k,n,a]of[['s',L('steck'),0],['p',L('putz'),1],['m',L('mech'),2]])while(bots.filter(b=>b.art===k).length<n){const G=kleinBot(a);G.position.copy(pol(Math.random()*6,16,a?0:3.6));bots.push({art:k,G,z:'warte',t:Math.random()})}}
const vorRack=(r,d)=>r.C.clone().addScaledVector(r.nv,d);
function botGeh(b,nach,z){const s=b.art==='s';b.w=weg(b.G.position,nach,s?16.9:16,s?3.6:0);b.i=0;b.z=z}
function botLauf(b,dt){const s=b.art==='s',v=b.art==='k'?1.6*(1+.35*L('kurier')):s?1.5*(1+.25*L('tempo')):b.art==='m'?2.2*L('mech'):2.2;b.t-=dt;
 if(b.w){let st=v*dt;const p=b.G.position;while(st>0&&b.w){const q=b.w[b.i];if(!q){b.w=null;break}const l=p.distanceTo(q);if(l<=st){p.copy(q);st-=l;b.i++}else{_t.subVectors(q,p).normalize();p.addScaledVector(_t,st);if(Math.abs(_t.x)+Math.abs(_t.z)>.1){const y=Math.atan2(_t.x,_t.z);let d=y-b.G.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));b.G.rotation.y+=d*Math.min(1,dt*9)}st=0}}
  if(b.art==='k'){b.geh=(b.geh||0)+dt*v*3.2;const g=b.G.userData.gl,s=Math.sin(b.geh)*.55;g[0].rotation.x=b.c?-1.2:-s;g[1].rotation.x=b.c?-1.2:s;g[2].rotation.x=s;g[3].rotation.x=-s}if(b.w)return;b.t=.5;return}
 if(b.t>0)return;
 if(b.art==='p'){if(b.z==='putzt'){b.r.staub=Math.max(0,b.r.staub-.5);rackFarbe(b.r);b.t=.7;if(b.r.staub<=0)b.z='warte';return}if(b.r&&b.z==='hin'){b.z='putzt';return}const r=racks.filter(r=>r.staub>.15&&!bots.some(o=>o!==b&&o.art==='p'&&o.r===r&&o.z!=='warte')).sort((a,c)=>c.staub-a.staub)[0];if(!r){b.t=3;return}b.r=r;botGeh(b,vorRack(r,1),'hin');return}
 if(b.art==='m'){if(b.z==='hin'){if(b.r.kaputt)repariere(b.r,true);b.z='warte';b.t=1;return}const r=racks.filter(r=>r.kaputt).sort((a,c)=>a.C.distanceTo(b.G.position)-c.C.distanceTo(b.G.position))[0];if(!r){b.t=4;return}b.r=r;botGeh(b,vorRack(r,1),'hin');b.t=0;return}
 // Kabelträger
 if(b.z==='warte'){let c=null;const H=haufen.filter(h=>h.n).sort((x,y)=>x.G.position.distanceTo(b.G.position)-y.G.position.distanceTo(b.G.position));for(const h of H){const l=h.slots.filter(i=>i>=0&&!kabel[i].res&&!rackVon(kabel[i].a).kaputt&&!rackVon(kabel[i].b).kaputt);if(l.length){c=kabel[l[Math.random()*l.length|0]];b.H=h;break}}if(!c){b.t=3;return}c.res=1;b.ziel=c;const hp=b.H.G.position,an=Math.atan2(hp.z,hp.x);botGeh(b,pol(an,s?14.6:HR+HW*b.H.s+.5),'zumHaufen');return}
 if(b.z==='zumHaufen'){const c=b.ziel;c.res=0;if(c.st!==0){b.z='warte';return}ausHaufen(c.i);c.st=2;b.c=c;if(!b.st){b.st=new THREE.Mesh(steckG,mSteck());b.st.position.set(0,s?-.35:1.35,s?.2:.55);b.G.add(b.st)}b.st.visible=true;b.st.material.color.set(rackVon(c.a).col);botGeh(b,vorRack(rackVon(c.a),s?.75:1),'zuA');return}
 const c=b.c,r=rackVon(b.z==='zuA'?c.a:c.b);funken(portPos(b.z==='zuA'?c.a:c.b,.6),r.col,8,.6);
 if(b.z==='zuA'){b.st.material.color.set(rackVon(c.b).col);botGeh(b,vorRack(rackVon(c.b),s?.75:1),'zuB');return}
 b.st.visible=false;b.c=null;b.z='warte';fertig(c,[portPos(c.a,.6),b.G.position.clone().setY(1),portPos(c.b,.6)])}
/* Steuerung */
const maus=matchMedia('(hover:hover) and (pointer:fine)').matches;document.body.classList.toggle('maus',maus);
const app=$('#app'),ort=e=>dreh?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
function groesse(){const w=innerWidth,h=innerHeight;dreh=h>w&&!maus;W=dreh?h:w;H=dreh?w:h;app.style.width=W+'px';app.style.height=H+'px';app.style.transform=dreh?`translateX(${w}px) rotate(90deg)`:'';app.style.setProperty('--r',!maus&&W/H>1.9?'46px':'14px');ren.setPixelRatio(Math.min(devicePixelRatio||1,guete));ren.setSize(W,H,false);spiegel.rt.setSize(W*guete*.45|0,H*guete*.45|0);kam.aspect=W/H;kam.updateProjectionMatrix()}
let guete=maus?1.75:2;addEventListener('resize',groesse);
const tasten={};let st=null,um1=null;const lauf={x:0,y:0};
const umsehen=(dx,dy,k)=>{P.yaw-=dx*k;P.pit=klemm(P.pit-dy*k,-1.35,1.35)};
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(!an)return;if(e.pointerType==='mouse'){if(!document.pointerLockElement){fang();um1={id:e.pointerId,x:e.clientX,y:e.clientY,b:0,m:1}}if(e.button===0){druck=true;tu()}else if(e.button===2)lege();return}
 const[x,y]=ort(e);try{cv.setPointerCapture(e.pointerId)}catch{}if(mini){mini.h=true;mini.pid=e.pointerId;return}
 if(x<W*.42&&!st){st={id:e.pointerId,x,y};const s=$('#stick');s.hidden=false;s.style.left=x+'px';s.style.top=y+'px';s.firstChild.style.transform=''}else if(!um1)um1={id:e.pointerId,x,y,x0:x,y0:y,b:0,t:e.timeStamp}});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){if(document.pointerLockElement)umsehen(e.movementX,e.movementY,.0022);else if(um1&&e.buttons){umsehen(e.clientX-um1.x,e.clientY-um1.y,.004);um1.x=e.clientX;um1.y=e.clientY}return}
 const[x,y]=ort(e);if(st&&e.pointerId===st.id){let dx=x-st.x,dy=y-st.y;const l=Math.hypot(dx,dy),m=48;if(l>m){dx*=m/l;dy*=m/l}lauf.x=dx/m;lauf.y=dy/m;$('#stick i').style.transform=`translate(${dx}px,${dy}px)`}
 else if(um1&&e.pointerId===um1.id){um1.b=Math.max(um1.b,Math.hypot(x-um1.x0,y-um1.y0));umsehen(x-um1.x,y-um1.y,.0052);um1.x=x;um1.y=y}});
const hoch=e=>{if(e.pointerType==='mouse'){lass();um1=null;return}if(mini&&mini.pid===e.pointerId){miniLos();return}if(st&&e.pointerId===st.id){st=null;lauf.x=lauf.y=0;$('#stick').hidden=true}if(um1&&e.pointerId===um1.id){const u=um1;um1=null;if(e.type==='pointerup'&&u.b<10&&e.timeStamp-u.t<350&&!mini){const z=schau(blick(u.x/W*2-1,1-u.y/H*2),true);if(z&&deute(z)?.ja&&!deute(z).putz)tu(z)}}};
cv.addEventListener('pointerup',hoch);cv.addEventListener('pointercancel',hoch);addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());
const fang=()=>{if(maus)try{const p=cv.requestPointerLock();p?.catch?.(()=>{})}catch{}},frei=()=>{if(document.pointerLockElement)document.exitPointerLock();lass();for(const k in tasten)tasten[k]=0};
const akt=$('#akt');akt.addEventListener('pointerdown',e=>{e.preventDefault();audio();druck=true;try{akt.setPointerCapture(e.pointerId)}catch{}tu()});for(const t of['pointerup','pointercancel'])akt.addEventListener(t,lass);
$('#los').onclick=lege;const roller=()=>{if(!L('roller')){toast('Den Roller gibt es im Shop');return}fahrt=!fahrt};$('#fahr').onclick=roller;$('#shopb').onclick=()=>laden(true);$('#menu').onclick=()=>menue();
addEventListener('keydown',e=>{if(e.repeat)return;if(!$('#start').hidden){if(e.code==='Enter'||e.code==='Space')los();return}const offenS=!$('#shop').hidden;if(e.code==='KeyB'||e.code==='Tab'||offenS&&e.code==='Escape'){e.preventDefault();laden(!offenS);return}if(!an||offenS||!$('#mod').hidden)return;tasten[e.code]=1;if(e.code==='KeyE'||e.code==='Space'){e.preventDefault();druck=true;tu()}if(e.code==='KeyQ')lege();if(e.code==='KeyF')roller();if(e.code==='KeyM')menue()});
addEventListener('keyup',e=>{tasten[e.code]=0;if(e.code==='KeyE'||e.code==='Space')lass()});
/* Shop, Menü */
let grp='Körper';const GR=['Körper','Werkzeug','Halle','Roboter'];
function laden(auf){$('#shop').hidden=!auf;if(auf){frei();lauf.x=lauf.y=0;const k=GR.find(g=>Object.keys(UPS).some(i=>UPS[i].g===g&&kann(i)));if(k&&!Object.keys(UPS).some(i=>UPS[i].g===grp&&kann(i)))grp=k;liste()}else fang()}
let sig='';function liste(){txt($('#sg'),fmt(Math.floor(S.b)));const s=grp+Object.keys(UPS).map(i=>L(i)+(kann(i)?'k':'')).join();if(s===sig&&$('#liste').firstChild)return;sig=s;
 $('.tabs').innerHTML=GR.map(g=>`<button class="${g===grp?'an':''}" data-g="${g}">${g}${Object.keys(UPS).some(i=>UPS[i].g===g&&kann(i))?' •':''}</button>`).join('');
 $('#liste').innerHTML=Object.keys(UPS).filter(i=>UPS[i].g===grp).map(i=>{const u=UPS[i],l=L(i),v=l>=u.m;return`<button class="u ${kann(i)?'kann':v||!offen(i)?'zu':''}" data-u="${i}"><h3>${u.n}<span>${l} von ${u.m}</span></h3><p>${v?'Voll ausgebaut.':u.d(l)}</p><em>${v?'Fertig':offen(i)?fmt(preis(i)):u.x?'Erst den kaputten Roboter an der Wand reparieren':`Braucht ${UPS[u.r[0]].n} Stufe ${u.r[1]}`}</em></button>`}).join('')}
$('.tabs').onclick=e=>{const g=e.target.dataset.g;if(g){grp=g;liste();$('#liste').scrollTop=0}};
function kaufe(i){if(!kann(i)){kl.nein();return}S.b-=preis(i);S.lv[i]=L(i)+1;kl.kauf();botsPruefen();ziele();liste();speicher()}
$('#liste').onclick=e=>{const b=e.target.closest('.u');if(b)kaufe(b.dataset.u)};$('.x').onclick=()=>laden(false);
function modal(t,s,bs){frei();const m=$('#mod'),d=m.firstChild;d.innerHTML='<h2></h2><p></p><div class="q"></div>';d.children[0].textContent=t;d.children[1].textContent=s;bs.forEach(([n,f],i)=>{const b=document.createElement('button');b.className=i?'leise':'go';b.textContent=n;b.onclick=()=>{m.hidden=true;f();audio()};d.children[2].append(b)});m.hidden=false}
function menue(){modal('Pause',`${S.done.toLocaleString('de-DE')} von 2.000 Kabeln stecken. Insgesamt verdient: ${fmt(S.all)}. Spielzeit: ${Math.floor(S.zeit/3600)} Std. ${Math.floor(S.zeit/60)%60} Min.`,[['Weiter',fang],[S.mute?'Ton an':'Ton aus',()=>{S.mute=!S.mute;menue()}],['Vollbild',()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()?.catch?.(()=>toast('Vollbild geht hier nicht'))}catch{toast('Vollbild geht hier nicht')}}],['Neu anfangen',()=>modal('Alles löschen?','Dein ganzer Fortschritt geht verloren.',[['Behalten',()=>{}],['Alles löschen',()=>{lade(null);S.t=Date.now();speicher();wolke();P.p.copy(pol(0,15.6))}]])]])}
/* Aufgabenliste */
const AUFG=[[()=>S.done>0||halt.length,'Geh zu einem Kabelhaufen und greif einen Stecker'],[()=>S.done>0||halt.some(h=>h.c.p[0]||h.c.p[1]),()=>naechste?`Bring ihn zu Schrank <b>${naechste.r.code}</b>, Port <b>${naechste.p%40+1}</b>`:'Greif einen Stecker'],[()=>S.done>0,()=>naechste?`Das andere Ende gehört in <b>${portName(naechste.p)}</b>`:'Greif einen Stecker'],[()=>Object.keys(S.lv).length,'Kauf im Shop dein erstes Upgrade'],[()=>L('schluessel'),()=>`Spare auf den Schraubenschlüssel (<b>${fmt(4e5)}</b>)`],[()=>S.rep>0,'Repariere einen defekten Schrank mit rotem Licht'],[()=>S.robo,'An der Außenwand liegt ein kaputter Roboter. Finde ihn!'],[()=>L('steck'),'Kauf deinen ersten Schienen-Bot'],[()=>S.ende,()=>{const e=ETAPPEN[S.etappe];return e?`Nächstes Ziel: <b>${e[1]}</b> bei ${e[0]}\u00a0%`:''}]];
let zAlt='';function anzeige(){const r=rate();txt($('#geld b'),fmt(Math.floor(S.b)));txt($('#geld span'),fmt(r)+'/s'+(fluss>.01?`, Fluss +${Math.round(fluss*100)}\u00a0%`:''));const f=S.done/KABEL*100;$('#prog b').style.width=f+'%';txt($('#prog span'),`${f.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})}\u00a0% des Internets repariert`);
 const a=AUFG.find(a=>!a[0]()),z=a?typeof a[1]==='function'?a[1]():a[1]:'';if(z!==zAlt){zAlt=z;$('#ziel').innerHTML=z;$('#ziel').hidden=!z}
 const n=Object.keys(UPS).filter(kann).length,b=$('#shopb b');b.hidden=!n;txt(b,String(n));$('#los').hidden=!halt.length;$('#fahr').hidden=!L('roller');$('#fahr').classList.toggle('an',fahrt);if(!$('#shop').hidden)liste();
 const zi=mini?null:schau(blick()),d=deute(zi);ziel=zi;const h=$('#hin');h.hidden=!d;if(d)txt(h,d.t);txt(akt,mini?'Halten':d?.b||'Greifen');akt.classList.toggle('bereit',!!(mini||d?.ja));
 const nr=zi?.k==='rack'?zi.r:null;if(nr!==nahR){nahR=nr;karte()}
 ring.userData.p=null;if(d?.pos&&(d.b==='Greifen'||S.done<2||L('licht')))ring.userData.p=d.pos;else if(naechste&&(L('licht')||S.done<2)&&naechste.r.C.distanceTo(P.p)<6)ring.userData.p=portPos(naechste.p,.53)}
/* Hauptschleife */
let brk=420,sT=0,uT=0;const wartung=dt=>{for(const r of racks)if(r.pay&&!r.kaputt&&r.staub<1){const a=r.staub;r.staub=Math.min(1,a+dt/2400*(1-.2*L('kuehl')));if((a*12|0)!==(r.staub*12|0))rackFarbe(r)}if(L('schluessel')&&(brk-=dt)<=0){brk=300+Math.random()*240;const l=racks.filter(r=>r.n&&!r.kaputt&&r!==naechste?.r);if(l.length){const r=l[Math.random()*l.length|0];r.kaputt=true;rackFarbe(r);toast(`Störung: Schrank ${r.code} ist ausgefallen`);kl.nein()}}};
function schritt(dt){zeit+=dt;S.zeit+=dt;verdiene(rate()*dt);if(flussT>0)flussT-=dt;else fluss=Math.max(0,fluss-dt*.06);koffein=Math.max(0,koffein-dt);wartung(dt);for(const b of bots)botLauf(b,dt);flugLauf(dt);funkenLauf(dt);
 let x=lauf.x+(tasten.KeyD||tasten.ArrowRight?1:0)-(tasten.KeyA||tasten.ArrowLeft?1:0),y=lauf.y+(tasten.KeyS||tasten.ArrowDown?1:0)-(tasten.KeyW||tasten.ArrowUp?1:0);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}if(mini)x=y=0;
 if(l>.05&&!mini){const v=tempo()*(fahrt?[1,1.7,2.1,2.5][L('roller')]:1)*dt,s=Math.sin(P.yaw),c=Math.cos(P.yaw);P.p.x+=(x*c+y*s)*v;P.p.z+=(-x*s+y*c)*v;stoss(P.p);P.geh+=v*(fahrt?0:1);for(const h of halt){const a=h.spur[h.spur.length-1];if(Math.hypot(a.x-P.p.x,a.z-P.p.z)>.7){h.spur.push(P.p.clone().setY(.05));if(h.spur.length>46)h.spur.splice(2,1)}}}
 if(spritzt&&druck){const z=schau(blick());if(z?.k==='rack'&&z.r.staub>0){for(const r of racks)if(r.row===z.r.row&&Math.abs(r.k-z.r.k)<=(L('wasser')>1?1:0)&&r.staub>0){r.staub=Math.max(0,r.staub-dt*(.5+.35*L('wasser')));rackFarbe(r);if(r.staub===0){const v=Math.max(2e4,rate()*3);verdiene(v);toast(`${r.code} gereinigt: +${fmt(v)}`)}}if(Math.random()<.5)funken(o3(z),0xbfeaff,2,.6)}}}
const o3=z=>z.r.C.clone().addScaledVector(z.r.rt,z.x).addScaledVector(z.r.nv,.6).setY(z.y);
function bild(dt){const b=Math.sin(P.geh*3.1)*.028;if(an){kam.position.set(P.p.x,1.66+b,P.p.z);kam.rotation.set(P.pit,P.yaw,0)}else{const a=zeit*.05+.35;kam.position.set(Math.cos(a)*16.4,3.1,Math.sin(a)*16.4);kam.lookAt(0,2.4,0)}
 hand.position.set(.3+Math.sin(P.geh*1.55)*.012,-.3+b*.5+(P.pit<0?0:-P.pit*.05),-.62);const zg=halt.flatMap(h=>[h]).slice(-9);handSt.forEach((s,i)=>{const h=zg[i];s.G.visible=an&&!!h&&!fahrt;if(h){s.m.color.set(rackVon(h.c.p[0]?h.c.b:h.c.a).col);s.k.color.copy(s.m.color);const n=zg.length;s.G.position.set((i-(n-1)/2)*.075,.05-Math.abs(i-(n-1)/2)*.012,0);s.G.rotation.z=-(i-(n-1)/2)*.12}});handschuh.visible=an&&zg.length>0&&!fahrt;handschuh.position.set(.012,-.075,.05);lenker.visible=an&&fahrt;strahl.visible=spritzt&&druck;
 schlepp.leer();for(let i=0;i<Math.min(4,halt.length);i++){const h=halt[halt.length-1-i],s=h.spur,q=s.map((p,k)=>k<1?p:p.clone().add(V(Math.sin(k*1.3+i*2)*.09+i*.05,0,Math.cos(k*1.1+i)*.09)));q.push(P.p.clone().setY(.04).add(V(Math.sin(P.yaw)*.1,0,Math.cos(P.yaw)*.1)),P.p.clone().add(V(Math.cos(P.yaw)*.25-Math.sin(P.yaw)*.35,.75,-Math.sin(P.yaw)*.25-Math.cos(P.yaw)*.35)));if(q.length>2)schlepp.dazu(glatt(q,Math.min(90,q.length*2)),ARTEN[h.c.art].r,lin(rackVon(h.c.p[0]?h.c.b:h.c.a).col))}schlepp.fertig();
 const rp=ring.userData.p;ring.visible=an&&!!rp;if(rp){ring.position.copy(rp);ring.scale.setScalar(1.15+Math.sin(zeit*8)*.18);ring.lookAt(kam.position)}
 const zn=naechste,fu=zn&&(L('strahl')||S.done<3);saeule.visible=an&&!!zn&&(L('strahl')>1||S.done<3);if(saeule.visible){saeule.position.copy(zn.r.C).addScaledVector(zn.r.nv,.9).setY(7);saeule.material.color.set(zn.r.col)}
 const pf=$('#pfeil');pf.hidden=!fu;if(fu){const v=zn.r.C.clone().addScaledVector(zn.r.nv,1.2).sub(P.p),a=Math.atan2(-v.x,-v.z)-P.yaw;pf.firstChild.style.transform=`rotate(${-a}rad)`;txt(pf.lastChild,`${zn.r.code}, ${Math.round(v.length())} m`)}
 leben(dt,zeit);ausgabe(dt)}
let last=0,lang=0;function frame(t){requestAnimationFrame(frame);const roh=(t-last)/1000||0,dt=Math.min(.1,roh);last=t;if(an||!$('#start').hidden){if(an&&$('#mod').hidden)schritt(dt);else{zeit+=dt;flugLauf(dt)}if(mini)miniLauf(dt);if($('#shop').hidden)bild(dt)}
 if(an){if((uT+=dt)>.08){uT=0;anzeige()}if((sT+=roh)>6){sT=0;speicher();if((frame.n=(frame.n||0)+1)%6===0)wolke()}}
 if(tT>0&&(tT-=dt)<=0)$('#toast').style.opacity=0;if(gT>0&&(gT-=dt)<=0)$('#gross').style.opacity=0;
 lang=lang*.95+Math.min(.1,roh)*.05;if(an&&zeit>6&&lang>.027&&(guete>1||spiegel.an)){if(guete<=1.5&&spiegel.an)spiegel.an=false;else guete-=.25;lang=.016;groesse()}}
function los(){audio();$('#start').hidden=true;$('#hud').hidden=false;an=true;ziele();if($('#mod').hidden)fang()}$('#los1').onclick=los;
let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();speicher();wolke();lass()}else if(hid){weg0((Date.now()-hid)/1000);hid=0}});addEventListener('pagehide',speicher);
let alt=null;try{alt=JSON.parse(localStorage.getItem(KEY))}catch{}const altT=gueltig(alt)?alt.t:0;groesse();lade(gueltig(alt)?alt:null);ziele();requestAnimationFrame(frame);
if(self.claude?.use)(async()=>{try{const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;const d=db.doc(`data/users/${id}/save3d`),s=await d.get();if(s.metadata?.fromCache)return;if(s.exists){let o=null;try{o=JSON.parse(s.data().save)}catch{}if(gueltig(o)&&o.t>altT+1000&&o.all>=S.all){lade(o);ziele()}}cloud=d}catch{}})();
if('serviceWorker'in navigator&&/github\.io$|^localhost$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
if(location.hash==='#test')window.T={P,halt,bots,schritt,bild,schau,blick,deute,tu,lass,stecke,nimm,greife,lade,fertig,kaufe,repariere,anzeige,ziele,los,speicher,get S(){return S},get mini(){return mini},get robo(){return robo},set an(v){an=v},get naechste(){return naechste}}}
