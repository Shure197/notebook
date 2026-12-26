/* Kabelsalat – Hallentechnik: Strom, Hitze, Feuer, Kabelbinder, Linie, Baustellen, Leitstand */
'use strict';
const X={trag:null}; // spiel.js hängt hier seine Funktionen ein
const SEK=[0,1,2,3,4].map(()=>({last:0,cap:10,kuehl:4,z:0}));
const wink=(s,d)=>ACH[s].a+d;
const beschr=(t,f='#fff',bg='#10141d',w=256,h=128,g2)=>new THREE.MeshBasicMaterial({map:tafel(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=f;g.textAlign='center';g.font=`700 ${h*.42|0}px Arial`;g.fillText(t,w/2,h*.64,w-20);g2&&g2(g)})});
/* Serien gleicher Bauteile */
class Serie{constructor(max,...teile){this.m=teile.map(([g,m])=>{const o=new THREE.InstancedMesh(g,m,max);o.count=0;o.frustumCulled=false;if(m.isMeshStandardMaterial)o.castShadow=o.receiveShadow=true;szene.add(o);return o})}
 setze(l){const d=new THREE.Object3D();this.m.forEach(o=>{l.forEach(([p,ry],i)=>{d.position.copy(p);d.rotation.set(0,ry,0);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.count=l.length;o.instanceMatrix.needsUpdate=true});schatten()}}
const mGer=um(0x565e6e,0xc3c8d1,{map:BLECH,metalness:.55,roughness:.42}),mGelb=std(0xc98a18,.45,.3),mGlas=new THREE.MeshBasicMaterial({color:0x7fb4d0,transparent:true,opacity:.13,depthWrite:false}),mBlau=new THREE.MeshBasicMaterial({color:new THREE.Color(0x49b8ff).multiplyScalar(1.6)}),mGruen=new THREE.MeshBasicMaterial({color:new THREE.Color(0x49ff9a).multiplyScalar(1.4)});
const zyl=(r,h,n=16)=>new THREE.CylinderGeometry(r,r,h,n);
const sStrom=new Serie(20,[B(1.5,1.35,.95).translate(0,.72,0),mGer],[B(1.56,.12,1),mGelb],[B(.5,.3,.03).translate(-.35,1.05,.49),mSchw],[B(.36,.05,.035).translate(-.35,1.08,.5),mGruen],[zyl(.09,.6).translate(.5,1.6,0),mStahl]);
const sKlima=new Serie(20,[B(1.3,1.95,.85).translate(0,.98,0),mGer],[zyl(.42,.05,24).rotateX(Math.PI/2).translate(0,1.35,.43),mSchw],[new THREE.TorusGeometry(.42,.03,8,28).translate(0,1.35,.46),mStahl],[B(.9,.05,.03).translate(0,.62,.44),mBlau]);
const sTafel=new Serie(5,[B(1.5,1.6,.25).translate(0,1.5,0),mGer],[B(1.2,.5,.05).translate(0,1.05,.13),mSchw]);
const sTuer=new Serie(20,[B(.85,2.3,.05).translate(-1.36,1.15,0),mGlas],[B(.85,2.3,.05).translate(1.36,1.15,0),mGlas],[B(3.6,.16,.14).translate(0,2.36,0),mStahl],[B(3.4,.03,.15).translate(0,2.29,0),mBlau]);
const sPlane=new Serie(20,[B(6.6,2.5,1.14).translate(0,1.25,0),std(0x23272f,.9,.05)],[B(6.62,.12,1.16).translate(0,1.9,0),mGelb]);
const sPaneel=new Serie(10,[B(2.1,2.1,.07).translate(0,1.05,0),mGer],[B(.5,.4,.09).translate(.3,1.3,0),mSchw]);
const sBinder=new Serie(100,[B(.3,.035,.19),mSchw],[B(.3,.035,.19).translate(0,-.42,0),mSchw]);
/* Schalttafel-Anzeige je Bereich */
const anzL=[0,1,2,3,4].map(s=>{const m=new THREE.MeshBasicMaterial({color:0x40ff90}),p=add(B(.9,.09,.03),m);p.position.copy(pol(wink(s,0),WAND-.96,1.95));p.lookAt(0,1.95,0);const q=add(new THREE.PlaneGeometry(.9,.42),beschr('Strom S'+(s+1)));q.position.copy(pol(wink(s,0),WAND-.99,1.58));q.lookAt(0,1.58,0);return m});
sTafel.setze([0,1,2,3,4].map(s=>[pol(wink(s,0),WAND-.8),-wink(s,0)-Math.PI/2]));
const platzStrom=(s,k)=>pol(wink(s,-.1-k*.075),WAND-1.75),platzKlima=(s,k)=>pol(wink(s,.1+k*.075),WAND-1.7),ryWand=p=>-Math.atan2(p.z,p.x)-Math.PI/2;
/* Am Turm: Leitstand, Warenausgabe, Schredder, Regal */
const turmTeil=(a,r=TURM+.7)=>{const G=new THREE.Group();G.position.copy(pol(a,r));G.rotation.y=-a+Math.PI/2;szene.add(G);return G};
const leit=turmTeil(0),ausg=turmTeil(.62,TURM+.2),schred=turmTeil(-.62,TURM+.5),lager=turmTeil(-1.2,TURM+.3),bildsch=[];
{add(B(2.3,.07,.75),mHell,0,.92,0,leit);add(B(2.1,.88,.5),mGer,0,.45,-.08,leit);for(const x of[-.72,0,.72]){const m=beschr(x<0?'Strom':x?'Hitze':'Netz','#8fe6ff','#07131f'),p=add(B(.66,.42,.03),[mSchw,mSchw,mSchw,mSchw,m,mSchw],x,1.28,-.16,leit);p.rotation.y=-x*.35;p.rotation.x=-.08;add(B(.05,.2,.05),mSchw,x,1.03,-.2,leit)}
 add(B(1.9,2.1,.5),mGer,0,1.05,0,ausg);add(B(1.5,1,.06),mSchw,0,1,.24,ausg);const s=add(new THREE.PlaneGeometry(1.5,.3),beschr('Ausgabe','#fff','#7a4b12',512,100),0,1.78,.26,ausg);ausg.userData.k=add(B(.75,.6,.5),std(0x9a7445,.9,0),0,.8,.42,ausg);
 add(B(1.2,1.2,.9),mGelb,0,.6,0,schred);add(B(1,.5,.7),mSchw,0,1.4,0,schred);add(new THREE.PlaneGeometry(.9,.3),beschr('Schredder','#111','#e0a52a'),0,.75,.46,schred);
 for(const y of[.15,.75,1.35,1.95])add(B(1.7,.05,.5),mStahl,0,y,0,lager);for(const x of[-.83,.83])add(B(.05,2,.5),mStahl,x,1,0,lager);lager.userData.f=[...Array(8)].map((_,i)=>{const o=add(zyl(.07,.24),std([0x7a4a22,0x2b84c8,0xb8c832][i%3],.3,.4),-.6+(i%4)*.4,.9+(i>>2)*.6,.05,lager);o.visible=false;return o})}
/* Hebebühne und Stege */
const liftG=new THREE.Group(),LIFTA=TAU*.3,STEG=[0,7.1,12.6];liftG.position.copy(pol(LIFTA,WAND-3.1));liftG.rotation.y=-LIFTA+Math.PI/2;szene.add(liftG);const liftP=new THREE.Group();liftG.add(liftP);const schere=[];
{add(B(1.9,.3,1.5),mGelb,0,.15,0,liftG);add(B(1.9,.1,1.5),mStahl,0,.4,0,liftP);for(const[x,z,w,d]of[[-.93,0,.04,1.5],[.93,0,.04,1.5],[0,-.73,1.9,.04]])for(const y of[.95,1.4])add(B(w,.05,d),mGelb,x,y,z,liftP);for(let i=0;i<12;i++)schere.push(add(B(.07,1,.07),mStahl,i%2?.6:-.6,0,0,liftG))}
let liftY=0,liftZ=0;function liftBau(){liftP.position.y=liftY;const n=6,h=(liftY+.1)/n,L0=1.7,a=Math.asin(Math.min(.98,h/L0));schere.forEach((o,i)=>{const k=i>>1;o.position.y=.3+h*(k+.5);o.rotation.x=(i%2?1:-1)*(Math.PI/2-a);o.scale.y=L0*.8})}liftBau();
/* Baustellen: Paneele, umgestürzter Schrank, Lüfter, Flecken */
const JOBS=[];
{for(let i=0;i<5;i++)JOBS.push({id:'p'+i,t:'Wandpaneel',n:3,p:pol(wink(i,.5),WAND-1.25),k:'paneel',b:2e5,s:60});JOBS.push({id:'c',t:'Umgestürzter Schrank',n:4,p:pol(TAU*.5,WAND-4.2),k:'schrank',b:4e5,s:120});
 for(let i=0;i<10;i++){const o=i%2,a=TAU*(.03+i*.097);JOBS.push({id:'l'+i,t:'Lüfter',n:3,p:pol(a,WAND-.55,STEG[o+1]+1.5),k:'fan',e:o+1,b:2e7,s:90})}
 const r=zufall(31);for(let i=0;i<16;i++){const s=i%5,w=i<8;JOBS.push({id:'f'+i,t:'Fleck',k:'fleck',p:w?pol(wink(s,(r()-.5)*.5),26.3+r()*2):pol((i-8+.5)*TAU/8+.2,7.2),b:3e4,s:6})}
 for(const j of JOBS){if(j.k==='fan'){const G=new THREE.Group();G.position.copy(j.p);G.lookAt(0,j.p.y,0);szene.add(G);add(new THREE.TorusGeometry(.75,.08,8,28),mStahl,0,0,0,G);add(zyl(.72,.05,28).rotateX(Math.PI/2),mSchw,0,0,-.08,G);const f=j.rad=new THREE.Group();G.add(f);for(let i=0;i<5;i++){const b=add(B(.24,.62,.03),mGer,0,0,.05,f);b.geometry.translate(0,.36,0);b.rotation.z=i*TAU/5;b.rotation.y=0}add(zyl(.13,.1).rotateX(Math.PI/2),mGelb,0,0,.06,G);j.m=G;j.l=add(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:0xff4020}),.7,.85,.05,G)}
  else if(j.k==='schrank'){const G=j.m=new THREE.Group();G.position.copy(j.p);G.rotation.y=.4;szene.add(G);const o=j.o=new THREE.Group();G.add(o);add(B(1,RH,1.2).translate(0,RH/2,0),mGer,0,0,0,o);add(B(.86,2.1,.05).translate(0,1.15,0),mSchw,0,0,.6,o)}
  else if(j.k==='fleck'){const m=j.m=add(new THREE.PlaneGeometry(1.9,1.5),new THREE.MeshBasicMaterial({map:GLANZ,color:0x1b1208,transparent:true,opacity:.85,depthWrite:false}),j.p.x,.018,j.p.z);m.rotation.set(-Math.PI/2,0,r()*3)}}}
function jobBild(){const pa=[];for(const j of JOBS){const d=S.jobs[j.id];if(j.k==='paneel'){const p=j.p.clone(),a=Math.atan2(p.z,p.x);if(d)pa.push([pol(a,WAND-.72,.6),-a-Math.PI/2]);else pa.push([p,-a-Math.PI/2+.5])}else if(j.k==='schrank'){j.o.rotation.x=d?0:1.45;j.o.position.y=d?0:.55}else if(j.k==='fleck')j.m.visible=!d;else j.l.material.color.set(d?0x40ff90:0xff4020)}sPaneel.setze(pa)}
/* Aufzug und Linie je Haufen */
const mBand=std(0x15171c,.85,.1),linien=[...Array(6)].map((_,h)=>{const a=(h+.5)*TAU/6,G=new THREE.Group();G.position.copy(pol(a,15.7));G.rotation.y=-a+Math.PI/2;szene.add(G);const T={},g=(n,f)=>{const q=T[n]=new THREE.Group();q.visible=false;G.add(q);f(q)};
 g('riser',q=>{add(B(.95,.25,.85),mGelb,2,.13,.05,q);for(const x of[1.62,2.38])add(B(.08,3.5,.12),mStahl,x,1.75,.25,q);add(B(.86,.1,.3),mStahl,2,3.5,.25,q);add(B(.6,.03,1),mStahl,2,3.45,.75,q);T.korbW=add(B(.62,.1,.45),mGer,2,.6,0,q);add(B(.3,.2,.05),mSchw,1.4,1.2,.2,q);add(B(.2,.05,.06),mGruen,1.4,1.22,.2,q)});
 g('korb',q=>{for(const[x,z,w,d]of[[2,-.75,.9,.04],[2,-.3,.9,.04],[1.56,-.52,.04,.5],[2.44,-.52,.04,.5]])add(B(w,.5,d),mStahl,x,.45,z,q);add(B(.9,.04,.5),mSchw,2,.22,-.52,q)});
 g('rippen',q=>{for(let i=0;i<7;i++)add(B(.26,.03,.3),mStahl,2.62,.7+i*.14,.25,q)});
 g('band',q=>{add(B(3,.12,.5),mBand,-.05,.8,0,q);for(const z of[-.28,.28])add(B(3.05,.16,.05),mStahl,-.05,.82,z,q);for(const x of[-1.4,0,1.35])for(const z of[-.22,.22])add(B(.06,.76,.06),mStahl,x,.38,z,q)});
 g('arm',q=>{add(zyl(.3,.3),mGelb,-2,.15,0,q);const d=T.dreh=new THREE.Group();d.position.set(-2,.3,0);q.add(d);add(zyl(.2,.4),mGer,0,.2,0,d);const o=T.ober=new THREE.Group();o.position.y=.45;d.add(o);add(B(.16,1,.16).translate(0,.5,0),mGelb,0,0,0,o);const u=T.unter=new THREE.Group();u.position.y=1;o.add(u);add(KU(.13),mSchw,0,0,0,u);add(B(.12,.9,.12).translate(0,.45,0),mGelb,0,0,0,u);add(B(.24,.08,.1),mSchw,0,.92,0,u);for(const x of[-.1,.1])add(B(.03,.18,.05),mStahl,x,1.02,0,u)});
 const bogen=(n,x,m,t)=>g(n,q=>{for(const z of[-.36,.36])add(B(.42,.75,.06),mGer,x,1.1,z,q);add(B(.46,.22,.8),mGer,x,1.52,0,q);add(B(.4,.04,.03),m,x,1.5,-.41,q)});bogen('tester',-.95,mGruen);bogen('cstat',-.1,mOr);bogen('sort',.72,mBlau);
 g('puffer',q=>{for(const y of[.2,.75,1.3])add(B(1.5,.04,.35),mStahl,-.2,y,.6,q);for(const x of[-.93,.53])add(B(.05,1.35,.35),mStahl,x,.68,.6,q)});
 g('kran',q=>{add(B(.22,4.6,.22),mGelb,-2.75,2.3,-.1,q);const b=T.kb=new THREE.Group();b.position.set(-2.75,4.5,-.1);q.add(b);add(B(.16,.2,4.6),mGelb,0,0,-2,b);T.kh=add(B(.03,1,.03).translate(0,-.5,0),mSchw,0,0,-3.4,b);T.kk=add(B(.4,.12,.4),mSchw,0,-1,-3.4,b)});
 const st=new THREE.InstancedMesh(steckG,mSteck(),8);st.count=0;st.frustumCulled=false;st.setColorAt(0,new THREE.Color());G.add(st);return{h,a,G,T,st,t:3,zug:[]}});
function linieBild(){for(const l of linien){const an=S.bau.riser[l.h],nr=S.bau.riser.slice(0,l.h+1).filter(x=>x).length,arm=an&&nr<=L('arm');l.an=an;l.arm=arm;l.T.riser.visible=!!an;l.T.korb.visible=!!an&&L('korb')>0;l.T.rippen.visible=!!an&&L('rippen')>0;l.T.arm.visible=l.T.band.visible=!!arm;for(const k of['tester','cstat','sort','puffer','kran'])l.T[k].visible=!!arm&&L(k)>0}schatten()}
const armTakt=()=>60/((3+.25*L('arm'))*(1+.06*L('band')+.08*L('sort')+.04*L('puffer')+.25*L('kran')+.25*L('rippen')));
const mitLinie=c=>{c.cat=Math.max(c.cat,L('cstat'));if(Math.random()<L('tester')*.2)c.tie=3};
function linieLauf(dt,zeit){for(const l of linien){if(!l.an)continue;const T=l.T,v=1+.3*L('riser')*(1+.25*L('rippen'));T.korbW.position.y=.6+2.7*Math.abs((zeit*v*.12+l.h*.3)%2-1)*(l.zug.length||l.heb>0?1:0);if(l.heb>0)l.heb-=dt;
  if(l.arm){const tk=armTakt();l.t-=dt;const q=1-klemm(l.t/tk,0,1),hin=q<.5?q*2:2-q*2;if(l.leer>0){l.leer-=dt;if(l.leer<=0)l.t=0}else{T.dreh.rotation.y=Math.PI+(q<.5?0:(q-.5)*2*Math.PI/2)*1-(q<.1?1-q*10:0)*0;T.ober.rotation.x=.35+.6*Math.sin(q*TAU)**2;T.unter.rotation.x=1.2+.5*Math.sin(q*TAU)**2;if(L('kran')){T.kb.rotation.y=-.5+Math.sin(zeit*.5+l.h)*.35;const h=1.2+1.2*Math.sin(zeit*.9+l.h)**2;T.kh.scale.y=h;T.kk.position.y=-h}}
   if(l.t<=0&&!(l.leer>0)){const c=holeLinie(l);if(c){ausHaufen(c.i);c.st=2;l.zug.push({c,t:0});l.t=tk}else l.leer=3}}
  let n=0;for(let i=l.zug.length-1;i>=0;i--){const z=l.zug[i];z.t+=dt*(.35+.02*L('band'));if(z.t>=1.35){l.zug.splice(i,1);mitLinie(z.c);X.fertig(z.c,[l.G.localToWorld(V(2,3.5,.3)),l.G.localToWorld(V(2,3.5,1)),portPos(z.c.b,.7)]);continue}if(n<8){_d.scale.setScalar(1);_d.rotation.set(0,Math.PI/2,0);if(z.t<1)_d.position.set(-1.5+3.4*z.t,.93,0);else _d.position.set(2,.9+2.6*(z.t-1)/.35,.1);_d.updateMatrix();l.st.setMatrixAt(n,_d.matrix);l.st.setColorAt(n++,_c.set(rackVon(z.c.a).col))}}
  if(n||l.st.count){l.st.count=n;l.st.instanceMatrix.needsUpdate=true;if(l.st.instanceColor)l.st.instanceColor.needsUpdate=true}}}
const steckbar=c=>c.st===0&&!c.res&&!rackVon(c.a).kaputt&&!rackVon(c.b).kaputt;
function holeLinie(l){const hs=L('kran')?[haufen[l.h],...haufen.filter(h=>h.h!==l.h)]:[haufen[l.h]];for(const H of hs){const k=H.slots.filter(i=>i>=0).map(i=>kabel[i]).filter(c=>steckbar(c)&&(!c.knoten||L('tester')));if(!k.length)continue;return L('sort')?k.reduce((a,b)=>ARTEN[b.art].v>ARTEN[a.art].v?b:a):k[Math.random()*k.length|0]}return null}
/* Aufbau aus dem Spielstand zeichnen */
function bauBild(){const st=[],kl=[],tu=[],pl=[];for(let s=0;s<5;s++){S.bau.strom[s].forEach((_,k)=>{const p=platzStrom(s,k);st.push([p,ryWand(p)])});for(let k=0;k<S.bau.klima[s];k++){const p=platzKlima(s,k);kl.push([p,ryWand(p)])}}
 S.bau.tuer.forEach((t,i)=>{if(t){const g=gang(i),ry=-ACH[i>>1].a-Math.PI/2;tu.push([g.i,ry],[g.a,ry])}});for(let w=0;w<20;w++)if(!reiheOffen(w)){const A=ACH[w>>2];pl.push([A.o.clone().multiplyScalar(RI+3.25).addScaledVector(A.t,X0[w%4]),-A.a])}
 sStrom.setze(st);sKlima.setze(kl);sTuer.setze(tu);sPlane.setze(pl);linieBild();jobBild();schred.visible=!!L('schredder');lager.visible=!!L('regal');liftG.visible=!!L('lift');lager.userData.f.forEach((o,i)=>o.visible=i<S.trank.length);
 for(const r of racks)r.gang=S.bau.tuer[(r.row>>2)*2+(r.row%4>>1)]}
const gang=i=>{const A=ACH[i>>1],x=(i%2?1:-1)*3.375;return{i:A.o.clone().multiplyScalar(RI-.05).addScaledVector(A.t,x),a:A.o.clone().multiplyScalar(RI+6.55).addScaledVector(A.t,x)}};
/* Kabelbinder-Bänder am Schrank */
const binderBild=()=>sBinder.setze(racks.filter(r=>r.ti>r.lo&&r.ti>3).map(r=>[r.C.clone().addScaledVector(r.rt,.56).addScaledVector(r.nv,.62).setY(2.3),-ACH[r.sek].a]));
/* Wärmebild */
const waerme=quads(racks.map(r=>({p:feld(r,-.65,.65,0,RH,.7),u:Array(8).fill(0)})),new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.6,depthWrite:false}));waerme.visible=false;waerme.renderOrder=4;
/* Flammen */
const flam=[...Array(6)].map(()=>{const G=new THREE.Group();for(let i=0;i<6;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLANZ,color:i%2?0xff5a10:0xffb030,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));G.add(s)}G.visible=false;szene.add(G);return G});
const flammen=zeit=>{const l=racks.filter(r=>r.feuer>0);flam.forEach((G,i)=>{const r=l[i];G.visible=!!r;if(!r)return;G.position.copy(r.C).addScaledVector(r.nv,.62).setY(1);G.children.forEach((s,k)=>{const t=(zeit*1.4+k*.17)%1;s.position.set(Math.sin(k*2.4+zeit*3)*.25,t*1.3,Math.cos(k*1.7)*.05);s.scale.setScalar((1-t)*(.8+k*.07));s.material.opacity=1-t})})};
/* Leuchtpunkte über Knoten */
const knP=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(900*3),3)),new THREE.PointsMaterial({size:.28,map:GLANZ,color:0xff5fd0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));knP.frustumCulled=false;knP.visible=false;szene.add(knP);
function knotenBild(){knP.visible=L('sinn')>0;if(!knP.visible)return;let n=0;const P=knP.geometry.attributes.position;for(const H of haufen)H.p.forEach((p,i)=>{if(p&&n<900&&kabel[H.slots[i>>1]]?.knoten){const v=p.clone().multiplyScalar(H.s).add(H.G.position);if(L('sinn')>1||v.distanceTo(X.P.p)<7)P.setXYZ(n++,v.x,v.y+.12,v.z)}});knP.geometry.setDrawRange(0,n);P.needsUpdate=true}
/* Rechnung: Strom, Hitze, Verdienst je Schrank */
const HART=[1,.85,1.05,.95,1.15,1.35];let recT=0;
function rechne(dt=0){for(const r of racks){r.pay=r.lo=r.ti=0;r.los=null}
 for(const c of kabel)if(c.st===3){const a=rackVon(c.a),b=rackVon(c.b);if(c.los){(c.los===2?b:a).los=c;continue}const v=ARTEN[c.art].v/2*CAT[c.cat];a.pay+=v;b.pay+=v;c.tie&1?a.ti++:a.lo++;c.tie&2?b.ti++:b.lo++}
 let kF=0,lF=0;SEK.forEach((k,s)=>{k.last=S.bau.klima[s]*1.2+S.bau.riser.filter((x,h)=>x&&naheSek(h)===s).length*1.5;k.cap=S.bau.strom[s].reduce((a,l)=>a+LEIST[l],0);k.kuehl=3+10*L('kaelte')+S.bau.klima[s]*14*(1+.35*L('kuehl'));k.w=0});
 for(const r of racks)if(r.n){const w=.4+.04*r.n+.4*(S.bau.gpu[r.i]||0);SEK[r.sek].last+=w;SEK[r.sek].w+=w}
 SEK.forEach(k=>{kF+=k.kuehl;lF+=k.w});
 SEK.forEach((k,s)=>{if(L('autok')&&lF)k.kuehl=kF*k.w/lF;k.ant=k.w?Math.min(1,k.kuehl/k.w):1;k.f=S.aus[s]?0:k.last>k.cap?.5:1;if(!S.aus[s]){if(k.last>k.cap){k.z+=dt;if(k.z>=45){S.aus[s]=1;k.z=0;X.alarm(`Sicherung in Bereich S${s+1} ist raus`)}}else k.z=Math.max(0,k.z-dt)}anzL[s].color.set(S.aus[s]?0xff2010:k.last>k.cap?0xffa020:0x40ff90)});
 for(const r of racks){const k=SEK[r.sek],fuell=r.n/PORTS,Z=22+58*(.3+.7*fuell)*HART[r.typ]*(1+.4*Math.min(1,r.lo/40))*(1-.82*k.ant)*(1-.12*L('wkuehl'))*(r.gang?.8:1)*(S.aus[r.sek]?.3:1);r.T+=(Z-r.T)*(dt?Math.min(1,dt*.05):1);
  r.xf=k.f*(r.T<=52?1:Math.max(.4,1-(r.T-52)/50))*(1+(S.bau.gpu[r.i]||0))*(S.haupt[r.sek]?1.25:1)*(r.n>9&&!r.lo?1.05:1)*(r.feuer>0?.3:1)}}
const naheSek=h=>Math.round((h+.5)/6*5)%5;
let feuT=0,losT=0;function technikLauf(dt,zeit){recT+=dt;if(recT>.5){rechne(recT);
  // Feuer
  const br=racks.filter(r=>r.feuer>0).length;if(br<3)for(const r of racks)if(r.T>68&&!(r.feuer>0)&&!r.kaputt&&Math.random()<recT*(r.T-66)/30/260){r.feuer=.01;X.alarm(`Feuer in Schrank ${r.code}`);break}
  for(const r of racks)if(r.feuer>0){const a=r.feuer;r.feuer+=recT;if(L('sprink')&&r.feuer>(L('sprink')>1?5:20)){loesche(r,true);continue}if((r.feuer/40|0)>(a/40|0)){const c=kabel.find(c=>c.st===3&&(rackVon(c.a)===r||rackVon(c.b)===r));if(c){X.raus(c);X.toast(`Ein Kabel in ${r.code} ist verbrannt. Es liegt neu im Haufen`)}}}
  // Stecker rutschen heraus
  let lo=0,best=null;for(const r of racks){lo+=r.lo;if(!best||r.lo>best.lo)best=r}if(lo>=60&&!kabel.some(c=>c.los)){losT+=recT;if(losT>Math.max(170,560-Math.log2(lo/16)*70)){losT=0;const l=kabel.filter(c=>c.st===3&&((rackVon(c.a)===best&&!(c.tie&1))||(rackVon(c.b)===best&&!(c.tie&2))));if(l.length){const c=l[Math.random()*l.length|0];c.los=rackVon(c.a)===best&&!(c.tie&1)?1:2;X.alarm(`In ${best.code} hat sich ein Stecker gelockert`)}}}
  if(waerme.visible){const f=waerme.geometry.attributes.color;for(const r of racks){_c.setHSL(klemm(.66-(r.T-22)/60*.66,0,.66),1,r.T>65?.55:.42);for(let k=0;k<4;k++)f.setXYZ(r.i*4+k,_c.r,_c.g,_c.b)}f.needsUpdate=true}
  binderZ=(binderZ+1)%6;if(!binderZ)binderBild();knotenBild();recT=0}
 linieLauf(dt,zeit);flammen(zeit);for(const j of JOBS)if(j.k==='fan'&&S.jobs[j.id])j.rad.rotation.z+=dt*5;ausg.userData.k.visible=S.paket.length>0;wasserT=Math.max(0,wasserT-dt);energieT=Math.max(0,energieT-dt);
 if(Math.abs(liftZ-liftY)>.01){const v=(L('lift')>2?4.5:2.2)*dt;const d=klemm(liftZ-liftY,-v,v);liftY+=d;if(X.aufLift)X.P.p.y=liftY+.02+(liftY>1?.0:0);liftBau();if(Math.abs(liftZ-liftY)<=.01){liftY=liftZ;if(X.aufLift){X.aufLift=false;const e=STEG.indexOf(liftZ);X.P.steg=e;X.P.p.copy(pol(LIFTA,e?WAND-1.5:WAND-4.6,e?STEG[e]:0))}}}}
let binderZ=0;
function loesche(r,auto){r.feuer=0;if(!auto)S.z.fe++;funken(r.C.clone().addScaledVector(r.nv,.7).setY(1.2),0xffffff,50,1);X.toast(auto?`Der Sprinkler hat ${r.code} gelöscht`:`${r.code} ist gelöscht`);rechne()}
/* Kabel festbinden und aufrüsten */
function binde(r,z){const l=[];for(const c of kabel)if(c.st===3)for(const e of[0,1]){const p=e?c.b:c.a;if(rackVon(p)===r&&!(c.tie&1<<e)){const q=p%40;l.push([Math.hypot(z.x-(q%5-2)*.215,z.y-(1.98-(q/5|0)*.19)),c,e])}}l.sort((a,b)=>a[0]-b[0]);const alle=L('buendel'),n=alle?l.length:Math.min(S.bind,l.length,1+2*L('schnell'));if(!n)return 0;l.slice(0,n).forEach(([,c,e])=>c.tie|=L('durch')?3:1<<e);S.bind-=alle?1:n;rechne();binderBild();return n}
function crimpe(r,z){const l=[];for(const c of kabel)if(c.st===3&&c.cat<L('crimp'))for(const p of[c.a,c.b])if(rackVon(p)===r){const q=p%40;l.push([Math.hypot(z.x-(q%5-2)*.215,z.y-(1.98-(q/5|0)*.19)),c,p]);break}l.sort((a,b)=>a[0]-b[0]);const n=l.slice(0,5);n.forEach(([,c,p])=>{c.cat=L('crimp');S.reste++;funken(portPos(p,.6),0x9fe8ff,5,.4)});rechne();return n.length}
const zuCrimpen=r=>L('crimp')&&kabel.some(c=>c.st===3&&c.cat<L('crimp')&&(rackVon(c.a)===r||rackVon(c.b)===r));
/* Hauptleitungen: ein Kabel je fertigem Bereich */
const sekFertig=s=>L('reihe')>=14&&racks.slice(s*20,s*20+20).every(r=>r.n===PORTS);
const bereitHaupt=()=>[0,1,2,3,4].filter(s=>!S.haupt[s]&&!(X.trag?.k==='haupt'&&X.trag.s===s)&&sekFertig(s));
const kabelH=new Schlauch(7,2500);function hauptBild(){kabelH.leer();for(let s=0;s<5;s++)if(S.haupt[s]){const a=wink(s,.05);kabelH.dazu(glatt([pol(a,TURM,4.6),pol(a,9,5.4),pol(a,16,5.2),pol(a,25,5.6),pol(a,WAND-1,4.5),pol(a,WAND-.9,2.4)],60),.09,lin(FARBEN[s*2+1]))}kabelH.fertig()}
/* Alles, was man außer Kabeln und Schränken benutzen kann */
const lohn=j=>Math.max(j.b,rate()*j.s)*(j.k==='fleck'?(zert('pu')?2:1):zert('rep')?2:1);
const KIT={strom:'Stromaggregat',klima:'Klimagerät',riser:'Kabelaufzug',tuer:'Gangtüren',gpu:'Grafikkarten',haupt:'Hauptleitung'};
function plaetze(k){const o=[];if(k==='strom'||k==='klima')for(let s=0;s<5;s++){const n=k==='strom'?S.bau.strom[s].length:S.bau.klima[s];if(n<4)o.push({p:(k==='strom'?platzStrom:platzKlima)(s,n),s,not:k==='strom'?SEK[s].last/SEK[s].cap:SEK[s].w/SEK[s].kuehl})}
 if(k==='riser')linien.forEach(l=>{if(!S.bau.riser[l.h])o.push({p:l.G.localToWorld(V(2,0,0)),s:l.h,not:haufen[l.h].n})});if(k==='tuer')S.bau.tuer.forEach((t,i)=>{if(!t&&reiheOffen((i>>1)*4+(i%2)*2))o.push({p:gang(i).i,s:i,not:1})});
 if(k==='gpu')racks.forEach(r=>{if(r.typ===5&&reiheOffen(r.row)&&(S.bau.gpu[r.i]||0)<4)o.push({p:r.C.clone().addScaledVector(r.nv,.7),s:r.i,not:r.n})});if(k==='haupt')o.push({p:pol(wink(X.trag.s,0),WAND-1),s:X.trag.s,not:1});return o}
function stelle(k,o){const T=X.trag;X.trag=null;if(k==='strom')S.bau.strom[o.s].push(0);else if(k==='klima')S.bau.klima[o.s]++;else if(k==='riser')S.bau.riser[o.s]=1;else if(k==='tuer')S.bau.tuer[o.s]=1;else if(k==='gpu')S.bau.gpu[o.s]=(S.bau.gpu[o.s]||0)+1;else{S.haupt[o.s]=1;hauptBild();X.gross(`Bereich S${o.s+1} ist komplett am Netz`,'25 % mehr Verdienst in diesem Bereich');X.kl.gross();X.pruefEnde()}
 funken(o.p.clone().setY(1),0xffd070,40,1);if(k!=='haupt')X.kl.kauf();bauBild();rechne();X.ziele();X.speicher()}
function punkte(){const o=[],P=X.P.p,e=X.P.steg||0,nu=(p,y,r,d,f,m=.86)=>{if(Math.hypot(p.x-P.x,p.z-P.z)<r)o.push({p:V(p.x,y,p.z),d,f,m})};
 if(e===0){const T=X.trag;if(T)for(const q of plaetze(T.k))nu(q.p,1,4,()=>({t:T.k==='haupt'?`Hauptleitung S${q.s+1} anschließen`:T.k==='gpu'?`Grafikkarten in ${racks[q.s].code} einbauen`:`${KIT[T.k]} hier aufstellen`,b:'Aufbauen',ja:true}),()=>stelle(T.k,q),.8);
  nu(leit.position,1.2,3,()=>({t:'Leitstand: Strom, Hitze und Standorte',b:'Ansehen',ja:true}),()=>X.leitstand());
  nu(ausg.position,1,3,()=>S.paket.length?{t:X.trag?'Stell erst auf, was du trägst':`${KIT[S.paket[0]]} mitnehmen${S.paket.length>1?`, ${S.paket.length} Pakete warten`:''}`,b:'Nehmen',ja:!X.trag}:{t:'Warenausgabe: Bausätze aus dem Shop landen hier',b:'Leer',ja:false},()=>{X.trag={k:S.paket.shift()};X.kl.greif();X.ziele()});
  for(const s of bereitHaupt())nu(pol(wink(s,0),TURM+.4),1.4,3,()=>({t:`Hauptleitung für Bereich S${s+1} mitnehmen`,b:'Nehmen',ja:!X.trag}),()=>{X.trag={k:'haupt',s};X.kl.greif();X.ziele()});
  if(L('schredder'))nu(schred.position,1,2.8,()=>({t:S.reste?`${S.reste} Kabelreste schreddern: ${fmt(resteWert())}`:'Schredder: keine Kabelreste dabei',b:'Schreddern',ja:S.reste>0}),()=>{const v=resteWert();verdiene(v);S.reste=0;X.toast('Schredder: +'+fmt(v));X.kl.kauf()});
  if(L('regal'))nu(lager.position,1.1,2.8,()=>({t:S.trank.length?`Aus dem Regal: ${TRANK[S.trank[0]].n} trinken`:'Regal: noch leer. Getränke gibt es am Automaten',b:'Trinken',ja:S.trank.length>0}),()=>{trinke(S.trank.shift());bauBild()});
  nu(automat.position,1.2,3,()=>({t:'Getränkeautomat',b:'Kaufen',ja:true}),()=>X.automat(),.84);
  for(let s=0;s<5;s++){nu(pol(wink(s,0),WAND-.9),1.5,3.2,()=>{const k=SEK[s];return S.aus[s]?{t:`Sicherung S${s+1} einschalten`,b:'Einschalten',ja:true}:{t:`Strom S${s+1}: ${k.last.toFixed(1).replace('.',',')} von ${k.cap} kW`,b:'Strom',ja:false}},()=>X.halte('Sicherung einschalten',1.2,()=>sicher(s)));
   S.bau.strom[s].forEach((l,k)=>{if(l<L('leistung'))nu(platzStrom(s,k),1,3,()=>({t:`Aggregat auf ${LEIST[l+1]} kW umbauen`,b:'Umbauen',ja:true}),()=>X.spiele('Aggregat umbauen',Math.max(1,4-L('schluessel')),()=>{S.bau.strom[s][k]++;rechne();X.kl.kauf();X.toast(`Aggregat liefert jetzt ${LEIST[l+1]} kW`)}))})}
  for(const l of linien)if(S.bau.riser[l.h])nu(l.G.localToWorld(V(2,0,-.2)),1.1,3,()=>{const n=X.halt.filter(h=>aufzugOk(h)).length;return{t:n?`${Math.min(n,nimmt())} Kabel in den Aufzug geben`:X.halt.length?'Der Aufzug nimmt nur Kabel, deren Enden noch frei und deren Schränke heil sind':'Aufzug: bring Kabel aus dem Haufen her',b:'Einlegen',ja:n>0}},()=>einlegen(l));
  if(L('lift')&&!X.aufLift)nu(liftG.position,1,2.8,()=>({t:liftY<.5?`Hebebühne: ${L('lift')>1?'Steg 1':'nach oben'}`:'Hebebühne herunterholen',b:'Fahren',ja:Math.abs(liftZ-liftY)<.01}),()=>lift(liftY<.5?1:0,liftY<.5))}
 else nu(liftG.position,X.P.p.y+1,3.2,()=>({t:e===1&&L('lift')>1?'Hebebühne: zum oberen Steg':'Hebebühne: nach unten',b:'Fahren',ja:Math.abs(liftZ-liftY)<.01}),()=>lift(e===1&&L('lift')>1?2:0,true));
 for(const j of JOBS)if(!S.jobs[j.id]&&(j.e||0)===e&&(j.k!=='fleck'||L('wasser')))nu(j.p,j.k==='fleck'?.02:j.p.y+(j.e?0:1),3.4,()=>j.k==='fleck'?{t:'Fleck wegspritzen: +'+fmt(lohn(j)),b:'Putzen',ja:true}:{t:L('schluessel')?`${j.t} reparieren: +${fmt(lohn(j))}`:`${j.t} ist kaputt. Du brauchst den Schraubenschlüssel`,b:'Reparieren',ja:!!L('schluessel')},()=>{const f=()=>{const v=lohn(j);S.jobs[j.id]=1;j.k==='fleck'?S.z.pu++:S.rep++;verdiene(v);X.toast(`${j.t} erledigt: +${fmt(v)}`);X.kl.kauf();funken(j.p.clone().setY(Math.max(.3,j.p.y)),0xbfeaff,30);jobBild();schatten()};j.k==='fleck'?X.halte('Fleck wegspritzen',1.6/L('wasser')+.4,f):X.spiele(j.t,Math.max(1,j.n+1-L('schluessel')),f)},j.k==='fleck'?.9:.82);
 return o}
const resteWert=()=>S.reste*Math.max(4e6,rate()*.5),sicher=s=>{S.aus[s]=0;SEK[s].z=0;rechne();X.kl.kauf();X.toast(SEK[s].last>SEK[s].cap?`S${s+1} läuft, ist aber weiter überlastet. Stell ein Aggregat dazu`:`S${s+1} läuft wieder`)};
function lift(e,mit){liftZ=STEG[e];if(mit){X.aufLift=true;X.P.p.set(liftG.position.x,liftY,liftG.position.z);X.P.steg=0}X.kl.zip()}
const nimmt=()=>3+3*L('korb')+(L('riser')>1?2:0),aufzugOk=h=>!h.c.p[0]&&!h.c.p[1]&&!rackVon(h.c.a).kaputt&&(L('riser')<4||!rackVon(h.c.b).kaputt);
function einlegen(l){const q=X.halt.filter(aufzugOk).slice(0,nimmt());l.heb=4;const von=l.G.localToWorld(V(2,3.5,.3));q.forEach((h,i)=>{if(L('riser')>=4){X.halt.splice(X.halt.indexOf(h),1);h.c.st=2;S.z.st++;setTimeout(()=>X.fertig(h.c,[von,von.clone().setY(4),portPos(h.c.b,.7)],0),200+i*140)}else{h.c.p[0]=1;const p=portPos(h.c.a,.6);funken(p,rackVon(h.c.a).col,14,.7);h.spur=[p,von.clone(),l.G.localToWorld(V(2,.4,-.3))]}});X.kl.zip();X.ziele()}
/* Getränke */
const TRANK=[{n:'Kaffee',t:'60 Sekunden schneller laufen',f(){koffein=60}},{n:'Wasser',t:'90 Sekunden bremsen Kabel nur halb so stark',f(){wasserT=90}},{n:'Energydrink',t:'90 Sekunden breiterer grüner Bereich',f(){energieT=90}}],trinke=i=>{TRANK[i].f();X.toast(`${TRANK[i].n}: ${TRANK[i].t}`);X.kl.kauf()};
/* Dringendster Alarm */
function alarme(){const o=[];for(const r of racks){if(r.feuer>0)o.push({p:r.C.clone().addScaledVector(r.nv,1.2),t:`Feuer in ${r.code}`,k:'Feuer',w:0})}for(let s=0;s<5;s++)if(S.aus[s])o.push({p:pol(wink(s,0),WAND-1.5),t:`Sicherung S${s+1} ist raus`,k:'S'+(s+1),w:1});else if(SEK[s].z>0)o.push({p:pol(wink(s,0),WAND-1.5),t:`S${s+1} überlastet, noch ${45-SEK[s].z|0} Sekunden`,k:'S'+(s+1),w:2});for(const c of kabel)if(c.los){const q=c.los===2?c.b:c.a,r=rackVon(q);o.push({p:r.C.clone().addScaledVector(r.nv,1.2),t:`Loser Stecker in ${portName(q)}`,k:r.code,w:3})}
 if(X.trag){const q=plaetze(X.trag.k).sort((a,b)=>b.not-a.not)[0];if(q)o.push({p:q.p,t:`${KIT[X.trag.k]} aufbauen${X.trag.k==='strom'||X.trag.k==='klima'?`, am nötigsten in S${q.s+1}`:''}`,k:'Hier',w:.5})}else if(S.paket.length)o.push({p:ausg.position,t:'Hol deinen Bausatz an der Ausgabe am Turm',k:'Ausgabe',w:4});else{const b=bereitHaupt();if(b.length)o.push({p:pol(wink(b[0],0),TURM+.6),t:`Bereich S${b[0]+1} ist fertig. Hol die Hauptleitung am Turm`,k:'Turm',w:5})}
 return o.sort((a,b)=>a.w-b.w)}
/* Feste Hindernisse */
function stossTechnik(p){const k=(q,m)=>{const dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz);if(d<m&&d>.001){p.x=q.x+dx/d*m;p.z=q.z+dz/d*m}};for(let s=0;s<5;s++){S.bau.strom[s].forEach((_,i)=>k(platzStrom(s,i),1.15));for(let i=0;i<S.bau.klima[s];i++)k(platzKlima(s,i),1.1)}k(leit.position,1.3);if(L('schredder'))k(schred.position,1);if(L('lift')&&liftY<.5)k(liftG.position,1.3);k(JOBS[5].p,S.jobs.c?.95:1.5);for(const l of linien)if(l.an)for(const x of l.arm?[-2,-1.2,-.4,.4,1.2,2]:[2])k(l.G.localToWorld(V(x,0,0)),.68)}
/* Standort wechseln: Schränke umfärben, Lichtstimmung */
function ortBild(){const O=ORTE[S.ort],u=fronten.geometry.attributes.uv;racks.forEach((r,i)=>{const q=uvR(r.typ%3*682,(r.typ/3|0)*1024,682,1024,2046,2048);for(let k=0;k<4;k++)u.setXY(i*4+k,q[k*2],q[k*2+1]);koe.setColorAt(i,_c.set(TYPEN[r.typ].c))});u.needsUpdate=koe.instanceColor.needsUpdate=true;himmelH.set(O.h);mOr.color.set(O.o);mOr.color.r**=1.3;mOr.color.g**=1.3;mOr.color.b**=1.3;mOr.color.multiplyScalar(2.6);sonne.color.set(O.l)}
/* Werkzeug in der Hand */
const geraet=new THREE.Group(),GE={};hand.add(geraet);{const g=(n,f)=>{const q=GE[n]=new THREE.Group();q.visible=false;geraet.add(q);f(q);q.traverse(o=>o.castShadow=o.receiveShadow=false)},ch=std(0xc4c9d2,.22,.95);
 g('schl',q=>{add(B(.035,.34,.014),ch,0,0,0,q);const t=add(new THREE.TorusGeometry(.045,.018,8,16,4.6),ch,0,.2,0,q);t.rotation.z=2.4;add(new THREE.TorusGeometry(.035,.014,8,16),ch,0,-.19,0,q)});
 g('zange',q=>{for(const s of[-1,1]){const a=add(B(.03,.24,.03),std(0xb5341f,.4,0),s*.035,-.09,0,q);a.rotation.z=s*.2;const b=add(B(.03,.1,.02),ch,s*.014,.07,0,q);b.rotation.z=-s*.15}});
 g('loesch',q=>{add(zyl(.075,.34),std(0xb01810,.28,.3),0,-.08,0,q);add(zyl(.03,.08),mSchw,0,.13,0,q);const d=add(zyl(.018,.24),mSchw,-.06,.16,-.12,q);d.rotation.x=1.3});
 g('spritze',q=>{const a=add(zyl(.022,.62),ch,0,.05,-.2,q);a.rotation.x=1.45;add(B(.05,.17,.06),mGelb,0,-.05,.08,q)});
 g('kiste',q=>{add(B(.52,.36,.4),std(0x9a7445,.9,0),-.25,-.05,-.2,q);add(B(.53,.05,.41),mGelb,-.25,-.05,-.2,q)})}
const wagen=new THREE.Group();{add(B(.62,.05,.85),mStahl,0,-1.15,-1.15,wagen);add(B(.62,.35,.03),mGer,0,-.98,-1.56,wagen);add(B(.6,.04,.04),mSchw,0,-.5,-.68,wagen);for(const x of[-.28,.28]){const s=add(B(.035,.7,.035),mStahl,x,-.82,-.72,wagen);for(const z of[-.85,-1.45])add(zyl(.07,.04).rotateZ(Math.PI/2),mSchw,x,-1.25,z,wagen)}}
const wagenSt=new THREE.InstancedMesh(steckG,mSteck(),24);wagenSt.count=0;wagenSt.setColorAt(0,new THREE.Color());wagenSt.frustumCulled=false;wagen.add(wagenSt);wagen.visible=false;wagen.scale.setScalar(.9);wagen.position.y=.3;kam.add(wagen);
const saeulen=[1,2,3].map(()=>{const m=saeule.clone();m.material=saeule.material.clone();m.visible=false;szene.add(m);return m});
