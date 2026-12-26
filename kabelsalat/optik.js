/* Kabelsalat – Optik: Raumlicht, plastische Anschlüsse, Bildschirme, Nachbearbeitung */
'use strict';
/* Raumlicht: jede Fläche bekommt Licht von Leuchtband, Turm und Deckenlampen */
const LICHT={band:{value:new THREE.Color(1,.42,.12)},pool:{value:new THREE.Color(.75,.86,1)},pk:{value:1}};
THREE.ShaderChunk.lights_pars_begin='uniform vec3 uBand;uniform vec3 uPool;uniform float uPk;\n'+THREE.ShaderChunk.lights_pars_begin;
THREE.ShaderChunk.lights_fragment_end+=`
#ifdef STANDARD
{vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix),wn=normal*mat3(viewMatrix);float r=max(.01,length(wp.xz));vec2 rd=wp.xz/r;
vec3 l=vec3(rd.x*30.6-wp.x,3.5-wp.y,rd.y*30.6-wp.z);float d=length(l),q=(.25+.75*max(0.,dot(wn,l/d)))/(1.+d*d*.32);
l=vec3(rd.x*5.7-wp.x,3.7-wp.y,rd.y*5.7-wp.z);d=length(l);q+=(.2+.8*max(0.,dot(wn,l/d)))/(1.+d*d*.55)*step(5.,r);
reflectedLight.indirectDiffuse+=uBand*q*2.6*BRDF_Lambert(material.diffuseColor);
float a=atan(wp.z,wp.x)-.16,n=floor(a/.6283185+.5),lr=mod(n+10.,2.)>.5?14.:20.;vec2 lp=vec2(cos(n*.6283185+.16),sin(n*.6283185+.16))*lr;float e=distance(lp,wp.xz),pl=exp(-e*e*.075)*(.22+.78*max(0.,wn.y))*smoothstep(16.,4.,wp.y);
reflectedLight.directDiffuse+=uPool*pl*uPk*BRDF_Lambert(material.diffuseColor)*3.4;
float ab=mix(.42,1.,smoothstep(-.1,1.7,wp.y+max(0.,wn.y)*1.5))*mix(1.,.5,smoothstep(8.,21.,wp.y));reflectedLight.indirectDiffuse*=ab;reflectedLight.indirectSpecular*=ab;}
#endif
`;
const obc=THREE.MeshStandardMaterial.prototype.onBeforeCompile;THREE.MeshStandardMaterial.prototype.onBeforeCompile=function(sh){sh.uniforms.uBand=LICHT.band;sh.uniforms.uPool=LICHT.pool;sh.uniforms.uPk=LICHT.pk};
{const alt=mBod.onBeforeCompile;mBod.onBeforeCompile=sh=>{alt(sh);sh.uniforms.uBand=LICHT.band;sh.uniforms.uPool=LICHT.pool;sh.uniforms.uPk=LICHT.pk}}
/* Rauheit aus der Textur ableiten: Kratzer und Schmutz glänzen anders */
const rau=(t,lo,hi)=>{const q=t.image,c=document.createElement('canvas');c.width=q.width/2;c.height=q.height/2;const g=c.getContext('2d');g.drawImage(q,0,0,c.width,c.height);const d=g.getImageData(0,0,c.width,c.height),D=d.data,r=zufall(12);for(let i=0;i<D.length;i+=4){const v=(D[i]+D[i+1]+D[i+2])/765;D[i]=D[i+1]=D[i+2]=klemm(hi-(hi-lo)*v+(r()-.5)*.08,0,1)*255}g.putImageData(d,0,0);g.globalAlpha=.16;for(let i=0;i<120;i++){g.strokeStyle=r()<.5?'#000':'#fff';g.lineWidth=.6;g.beginPath();const x=r()*c.width,y=r()*c.height,a=r()*6.3,l=10+r()*60;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}const n=new THREE.CanvasTexture(c);n.wrapS=n.wrapT=THREE.RepeatWrapping;n.repeat.copy(t.repeat);n.anisotropy=4;return n};
mBod.roughnessMap=rau(BOD,.3,.95);mBod.roughness=.8;mBod.color.set(0xffffff);mBod.bumpScale=1.4;
const rBlech=rau(BLECH,.38,.95),rWand=rau(WAN,.5,1);szene.traverse(o=>{const m=o.material;if(!m||!m.isMeshStandardMaterial)return;if(m.map===BLECH){m.roughnessMap=rBlech;m.roughness=.85;m.bumpMap=BLECH;m.bumpScale=2}});mWand.roughnessMap=rWand;mWand.roughness=1;mWand.bumpMap=WAN;mWand.bumpScale=3;mHell.bumpMap=mHell.map;mHell.bumpScale=2.5;
/* Plastische Anschlüsse: eigene Fassung je Form */
const sockel={};{const mS=std(0x59616f,.32,.85),mI=new THREE.MeshBasicMaterial({color:0x020304});
 const geo=n=>{const g={beginPath(){this.p=[]},moveTo(x,y){this.p.push([x,y])},lineTo(x,y){this.p.push([x,y])},closePath(){},arc(x,y,r){for(let i=0;i<14;i++)this.p.push([x+Math.cos(i*TAU/14)*r,y+Math.sin(i*TAU/14)*r])},rect(x,y,w,h){this.p=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]}};formPfad(g,n,0,0,1);const P=[],I=[],m=g.p.length,R=[[.058,.004],[.054,.03],[.042,.03],[.039,.004]];for(const[r,z]of R)for(const[x,y]of g.p)P.push(x*r,-y*r,z);for(let k=0;k<3;k++)for(let i=0;i<m;i++){const a=k*m+i,b=k*m+(i+1)%m;I.push(a,a+m,b,b,a+m,b+m)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setIndex(I);const u=q.toNonIndexed();u.computeVertexNormals();return u};
 mS.side=THREE.DoubleSide;for(const n of['Kreis','Quadrat','Sechseck','Raute','Dreieck','Stern']){const o=sockel[n]=new THREE.InstancedMesh(geo(n),mS,PORTS*SCHRAENKE);o.count=0;o.frustumCulled=false;o.layers.set(1);szene.add(o)}}
kam.layers.enable(1);
function sockelBild(){const n={},d=new THREE.Object3D();for(const k in sockel)n[k]=0;for(let p=0;p<PORTS*SCHRAENKE;p++){const f=form(p),r=rackVon(p);d.position.copy(portPos(p,.508)).y-=.006;d.rotation.y=Math.atan2(r.nv.x,r.nv.z);d.updateMatrix();sockel[f].setMatrixAt(n[f]++,d.matrix)}for(const k in sockel){sockel[k].count=n[k];sockel[k].instanceMatrix.needsUpdate=true}}
{const alt=ortBild;ortBild=function(){alt();sockelBild();const O=ORTE[S.ort];LICHT.band.value.set(O.o).multiplyScalar(1.05)}}
/* Turm: laufende Anzeigen */
const schirm=document.createElement('canvas');schirm.width=1024;schirm.height=512;const sT=new THREE.CanvasTexture(schirm);sT.colorSpace=THREE.SRGBColorSpace;sT.anisotropy=4;
{const m=new THREE.MeshBasicMaterial({map:sT,color:new THREE.Color(1.25,1.25,1.25)}),r1=TURM-.28;for(let i=0;i<8;i++){const a=(i+.5)*TAU/8,p=add(new THREE.PlaneGeometry(3,1.5),m);p.position.copy(pol(a,TURM*.926+.2,2.35));p.rotation.set(0,-a+Math.PI/2,0);p.rotation.order='YXZ';p.rotation.x=-.1;const f=add(B(3.16,1.66,.08),mSchw);f.position.copy(pol(a,TURM*.926+.12,2.35));f.rotation.copy(p.rotation);const q=add(new THREE.PlaneGeometry(2.3,1.15),m);q.position.copy(pol(a,3.42,7.4));q.rotation.y=-a+Math.PI/2}}
let sZ=9;const verl=[];function schirmBild(dt){if((sZ+=dt)<1)return;sZ=0;verl.push(rate());if(verl.length>60)verl.shift();const g=schirm.getContext('2d'),f='#7fd4ff',o='#ffa257';g.fillStyle='#04090f';g.fillRect(0,0,1024,512);g.strokeStyle='#123044';g.lineWidth=1;for(let x=0;x<1024;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,512);g.stroke()}for(let y=0;y<512;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke()}
 g.fillStyle=f;g.font='600 34px Barlow,Arial';g.textAlign='left';g.fillText(ORTE[S.ort].n+', Halle '+(S.ort+1),40,62);g.textAlign='right';g.fillText(fmt(rate())+'/s',984,62);g.font='700 104px Barlow,Arial';g.fillStyle='#eaf7ff';g.textAlign='left';g.fillText(((S.done+S.haupt.reduce((a,b)=>a+b,0))/ZIEL*100).toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1})+' %',36,180);
 for(let i=0;i<100;i++){const r=racks[i],x=40+(i%20)*22,y=226+(i/20|0)*30;g.fillStyle=!reiheOffen(r.row)?'#10202c':r.kaputt||r.feuer>0?'#ff4a2a':r.n===40?'#5dffa0':r.n?`rgba(90,190,255,${.35+r.n/60})`:'#1d3a4e';g.fillRect(x,y,17,24)}
 const M=Math.max(...verl,1);g.strokeStyle=o;g.lineWidth=5;g.beginPath();verl.forEach((v,i)=>g.lineTo(540+i*7.4,400-v/M*250));g.stroke();g.strokeStyle='#2a5872';g.strokeRect(530,130,454,290);SEK.forEach((k,s)=>{const x=40+s*192;g.fillStyle='#10202c';g.fillRect(x,444,170,14);g.fillStyle=S.aus[s]?'#ff4a2a':k.last>k.cap?o:f;g.fillRect(x,444,170*klemm(k.last/k.cap,0,1),14);g.font='600 22px Barlow,Arial';g.fillText('S'+(s+1),x,486)});sT.needsUpdate=true}
/* Wandleuchten, Deckenraster, Rohrbündel */
const mKalt=new THREE.MeshBasicMaterial({color:new THREE.Color(1.7,2.1,2.7)});
{const l=[],h=[],k=[];for(let i=0;i<20;i++){if(!(i%2))continue;const a=i*TAU/20;for(const y of[4.9,9.8,15]){l.push([pol(a,WAND-1.17,y),-a,[.05,1.5,.1]]);h.push([pol(a,WAND-1.14,y),-a,[.06,1.75,.3]])}}viele(B(1,1,1),mKalt,l);viele(B(1,1,1),mSchw,h).castShadow=false;
 const gl=new THREE.MeshBasicMaterial({map:GLANZ,color:0x5d86c8,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});viele(new THREE.PlaneGeometry(1,1),gl,l.map(([p,ry])=>[p.clone().multiplyScalar(1).setY(p.y).add(p.clone().setY(0).normalize().multiplyScalar(-.05)),ry-Math.PI/2,[3.2,4.4,1]]));
 // Kabelrinnen und Rohre an der Wand
 const r=zufall(77),z=[];for(let i=0;i<20;i++){const a=(i+.18)*TAU/20,n=2+(r()*4|0);for(let q=0;q<n;q++)z.push([pol(a+q*.009,WAND-.42,10.5),-a,[.09+r()*.06,20,.09+r()*.06]]);k.push([pol(a+.018,WAND-.4,2.2),-a,[.3,.5,.55]],[pol(a+.018,WAND-.4,8.6),-a,[.3,.5,.55]])}viele(new THREE.CylinderGeometry(.5,.5,1,8),mStahl,z).castShadow=false;viele(B(1,1,1),mStahl,k).castShadow=false;
 // Kanten und Warnstreifen am Boden vor den Reihen
 const wS=tafel(256,32,g=>{g.fillStyle='#0c0d10';g.fillRect(0,0,256,32);g.fillStyle='#d8930f';for(let i=-1;i<9;i++){g.beginPath();g.moveTo(i*32,32);g.lineTo(i*32+16,32);g.lineTo(i*32+32,0);g.lineTo(i*32+16,0);g.fill()}});const q=[];for(let w=0;w<20;w++){const A=ACH[w>>2];q.push([A.o.clone().multiplyScalar(RI-.72).addScaledVector(A.t,X0[w%4]).setY(.013),-A.a+Math.PI/2])}viele(new THREE.PlaneGeometry(1.25,.16).rotateX(-Math.PI/2),std(0xffffff,.7,0,{map:wS}),q).castShadow=false}
/* Stirnlampe */
const lampe=new THREE.SpotLight(0xfff1de,5,16,.62,.95,.8);lampe.position.set(.05,.12,0);kam.add(lampe);lampe.target.position.set(0,-.12,-4);kam.add(lampe.target);
/* Nachbearbeitung */
const post={an:true,ao:true,m:null};
{const quad=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),null);quad.frustumCulled=false;const sz=new THREE.Scene();sz.add(quad);const kc=new THREE.Camera(),HF={type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};
 const VS='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',mat=(fs,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 v;\n'+fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
 const A=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4,depthTexture:new THREE.DepthTexture(4,4,THREE.UnsignedIntType)}),ao=new THREE.WebGLRenderTarget(4,4,{depthBuffer:false}),bl=[0,1,2,3,4].map(()=>new THREE.WebGLRenderTarget(4,4,HF)),up=[0,1,2,3].map(()=>new THREE.WebGLRenderTarget(4,4,HF));
 const mH=mat('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);vec3 s=min(texture2D(t,v+o*p).rgb,vec3(12.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(.95,2.1,l);}gl_FragColor=vec4(c*.25,1.);}',{t:{value:null},p:{value:new THREE.Vector2()}});
 const mD=mat('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);c+=texture2D(t,v+o*p).rgb*2.+texture2D(t,v+vec2(o.x*2.*float(i%2==i/2),o.y*2.*float(i%2!=i/2))*p).rgb;}gl_FragColor=vec4(c/16.,1.);}',{t:{value:null},p:{value:new THREE.Vector2()}});
 const mU=mat('uniform sampler2D t,b;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,v+vec2(x,y)*p).rgb*float((2-abs(x))*(2-abs(y)));gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*.85,1.);}',{t:{value:null},b:{value:null},p:{value:new THREE.Vector2()}});
 const mA=mat(`uniform highp sampler2D d;uniform mat4 pi;uniform vec2 s,px;uniform float n,f;
 float z(vec2 u){float q=texture2D(d,u).x*2.-1.;return 2.*n*f/(f+n-q*(f-n));}
 vec3 pos(vec2 u){float q=z(u);return vec3((u*2.-1.)*s*q,-q);}
 void main(){float c=z(v);if(c>45.){gl_FragColor=vec4(1.);return;}vec3 p=pos(v),l=pos(v-vec2(px.x,0.)),r=pos(v+vec2(px.x,0.)),a=pos(v-vec2(0.,px.y)),b=pos(v+vec2(0.,px.y));vec3 dx=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,dy=abs(a.z-p.z)<abs(b.z-p.z)?p-a:b-p;vec3 N=normalize(cross(dx,dy));
 float h=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*6.2832,o=0.;
 for(int i=0;i<10;i++){float k=(float(i)+.5)/10.,t=h+float(i)*2.4;float R=mix(.06,.75,k*k);vec2 u=v+vec2(cos(t),sin(t))*R/s/c*.5;vec3 w=pos(u)-p;float e=length(w);o+=max(0.,dot(N,w/max(e,.001))-.12)*smoothstep(1.1,.15,e);}
 gl_FragColor=vec4(vec3(clamp(1.-o*.26,0.,1.)),1.);}`,{d:{value:A.depthTexture},s:{value:new THREE.Vector2()},px:{value:new THREE.Vector2()},n:{value:.05},f:{value:120}});
 const mE=mat(`uniform sampler2D t,b,a;uniform vec2 ap,px;uniform float aa,z,e;
 vec3 aces(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
 void main(){vec3 c=texture2D(t,v).rgb;if(aa>.5){float o=0.;for(int x=0;x<4;x++)for(int y=0;y<4;y++)o+=texture2D(a,v+(vec2(x,y)-1.5)*ap).r;o/=16.;float l=dot(c,vec3(.3,.6,.1));c*=mix(vec3(o)*mix(vec3(.9,.94,1.08),vec3(1.),o),vec3(1.),smoothstep(1.,3.,l));}
 c+=texture2D(b,v).rgb*.17;c*=e/.6;c=aces(c);
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.06);c=mix(c*vec3(.93,.99,1.1),c*vec3(1.05,1.,.94),smoothstep(.08,.65,l));c=mix(c,c*c*(3.-2.*c),.32);
 vec2 q=v-.5;c*=1.-dot(q,q)*.62;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(v+z,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c,1.);}`,{t:{value:A.texture},b:{value:up[0].texture},a:{value:ao.texture},ap:{value:new THREE.Vector2()},px:{value:new THREE.Vector2()},aa:{value:1},z:{value:0},e:{value:1}});
 let bw=0,bh=0;const pass=(m,z)=>{quad.material=m;ren.setRenderTarget(z);ren.render(sz,kc)};
 post.zeichne=()=>{const w=cv.width,h=cv.height;if(w!==bw||h!==bh){bw=w;bh=h;A.setSize(w,h);ao.setSize(w/2|0,h/2|0);bl.forEach((r,i)=>r.setSize(Math.max(2,w>>i+1),Math.max(2,h>>i+1)));up.forEach((r,i)=>r.setSize(Math.max(2,w>>i+1),Math.max(2,h>>i+1)))}
  const au=ren.shadowMap.autoUpdate;ren.setRenderTarget(A);ren.render(szene,kam);
  if(post.ao){const t=Math.tan(kam.fov*Math.PI/360);mA.uniforms.s.value.set(t*kam.aspect,t);mA.uniforms.px.value.set(1/w,1/h);pass(mA,ao)}
  mH.uniforms.t.value=A.texture;mH.uniforms.p.value.set(.5/w,.5/h).multiplyScalar(2);pass(mH,bl[0]);for(let i=1;i<5;i++){mD.uniforms.t.value=bl[i-1].texture;mD.uniforms.p.value.set(1/bl[i-1].width,1/bl[i-1].height);pass(mD,bl[i])}
  for(let i=3;i>=0;i--){const q=i===3?bl[4]:up[i+1];mU.uniforms.t.value=q.texture;mU.uniforms.b.value=bl[i].texture;mU.uniforms.p.value.set(1/q.width,1/q.height);pass(mU,up[i])}
  mE.uniforms.aa.value=post.ao?1:0;mE.uniforms.ap.value.set(1/ao.width,1/ao.height);mE.uniforms.z.value=Math.random();mE.uniforms.e.value=ren.toneMappingExposure;pass(mE,null)}}
/* Lichtstimmung neu abgestimmt */
helligkeit=function(f){f=Math.pow(klemm(f,0,1),.6);for(const[m,a,b]of UM){m.color.copy(a).lerp(b,f);m.envMapIntensity=.5+f*.35}szene.background.copy(himmelD).lerp(himmelH,f*.55);szene.fog.color.copy(szene.background);szene.fog.density=.021-.009*f;mLampe.color.copy(lampeD).lerp(lampeH,.25+.75*f);hemi.intensity=.62+.55*f;sonne.intensity=1.15+.95*f;LICHT.pk.value=.75+.75*f;lampe.intensity=4.2-2.7*f;ren.toneMappingExposure=1.02+.06*f};
