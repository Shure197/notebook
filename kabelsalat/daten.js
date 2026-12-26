/* Kabelsalat – Spieldaten und Wirtschaft (keine Grafik) */
'use strict';
const SEKTOREN=5,REIHEN=20,PRO_REIHE=5,SCHRAENKE=100,PORTS=40,KABEL=2000;
const BUCHST='ABCDEFGHIJKLMNOPQRST';
const ARTEN=[ // Kabelarten: Häufigkeit in den Reihen, Wert, Dicke
 {n:'Patchkabel',w:45,v:16,r:.020},{n:'Zwillingskabel',w:25,v:40,r:.022},{n:'Schirmkabel',w:15,v:110,r:.025},
 {n:'Koaxschlauch',w:8,v:320,r:.029},{n:'Starkstrom',w:7,v:320,r:.032},
 {n:'Glasfaser',w:0,v:900,r:.018},{n:'Backbone',w:0,v:2600,r:.036},{n:'Seekabel',w:0,v:8000,r:.046}];
const TYPEN=[ // Schrankarten
 {n:'Standard',c:0x59627a,f:['Kreis','Quadrat','Sechseck'],a:[0,1,2]},
 {n:'Speicher',c:0x7f8ba6,f:['Quadrat'],a:[0,1]},
 {n:'Rechner',c:0x3e4a66,f:['Raute','Kreis','Dreieck','Quadrat'],a:[1,2,3]},
 {n:'Glasfaser',c:0xc9d3e6,f:['Raute','Sechseck'],a:[2,3]},
 {n:'Strom',c:0xa3781e,f:['Dreieck'],a:[4]},
 {n:'Grafik',c:0x2d2f45,f:['Sechseck','Stern'],a:[2,3]}];
const DIENSTE=['Nordcloud','Helix DNS','Atlas Karten','Meridian Bank','Vektor Mail','Orbit Video','Lumen Suche','Kontor ERP','Signal 9','Hafen Logistik','Polar Backup','Quarz Pay','Delta Stream','Fernlicht News','Argo Travel','Prisma Foto','Sonar Musik','Titan Hosting','Ferrum CDN','Nexus Chat','Kompass Wetter','Archiv Eins','Kobalt Games','Zenit Börse','Medikus Netz','Strato Radio','Campus Online','Forum Null','Kurier Post','Observa','Tangente KI','Granit Cloud','Linie 7'];
const FARBEN=[0xc2186e,0x0a93b4,0xd69a05,0x4f22b8,0x1f9635,0xbb241c,0x1a43bd,0x86a60e,0xc95a14,0x0f8a6c];
const ETAPPEN=[[1,'Erstes Datenpaket'],[5,'E-Mails gehen wieder'],[10,'Die Suche läuft'],[18,'Landkarten laden'],[28,'Chats sind zurück'],[40,'Musik spielt wieder'],[52,'Spiele sind online'],[65,'Banken arbeiten'],[80,'Filme laufen'],[100,'Das Internet ist zurück']];
const UPS={ // g: Gruppe, m: Stufen, c: Grundpreis, f: Preisfaktor, r: Voraussetzung [id,Stufe]
 schuh:{g:'Körper',n:'Laufschuhe',m:10,c:6e4,f:3.3,d:l=>`Du läufst ${l*8+8} % schneller.`},
 griff:{g:'Körper',n:'Griffkraft',m:8,c:2.2e5,f:4.2,d:l=>`Du trägst ${l+2} Kabel gleichzeitig.`},
 ruhe:{g:'Körper',n:'Ruhige Hand',m:4,c:1.5e6,f:6,d:()=>'Der grüne Bereich bei Knoten und Schrauben wird breiter.'},
 spray:{g:'Körper',n:'Knotenspray',m:4,c:2e7,f:6,d:l=>`${l*25+25} % der Knoten lösen sich von selbst.`},
 schluessel:{g:'Werkzeug',n:'Schraubenschlüssel',m:3,c:4e5,f:14,d:l=>l?`Eine Schraube weniger pro Reparatur, also ${3-l}.`:'Repariert defekte Schränke und Roboter.'},
 licht:{g:'Werkzeug',n:'Port-Licht',m:3,c:5e5,f:22,d:l=>['Der richtige Port leuchtet auf und du musst weniger genau zielen.','Du musst nur noch auf den richtigen Schrank schauen.','Alle passenden Kabel in deiner Hand gehen auf einmal rein.'][l]||''},
 strahl:{g:'Werkzeug',n:'Leitstrahl',m:2,c:1.2e6,f:30,d:l=>l?'Eine Lichtsäule steht über deinem Zielschrank.':'Ein Pfeil zeigt dir immer den Weg zum nächsten Ziel.'},
 rechen:{g:'Werkzeug',n:'Rechen',m:4,c:3e7,f:7,r:['griff',2],d:l=>`Ein Griff zieht bis zu ${l+1} weitere Kabel aus demselben Bereich mit.`},
 magnet:{g:'Werkzeug',n:'Magnet',m:3,c:2.5e9,f:8,r:['rechen',2],d:l=>`Der Rechen greift ${l*2+2} Kabel mehr und nimmt zuerst Kabel derselben Reihe.`},
 roller:{g:'Werkzeug',n:'E-Roller',m:3,c:6e7,f:9,d:l=>`Mit dem Roller bist du ${[1.7,2.1,2.5][l]||''}-mal so schnell. Zum Stecken steigst du von selbst ab.`},
 wasser:{g:'Werkzeug',n:'Hochdruckreiniger',m:3,c:4e6,f:12,d:l=>l?'Putzt breiter und schneller.':'Spritzt Staub von den Schränken. Staub bremst bis zu 40 %.'},
 takt:{g:'Halle',n:'Leitungstempo',m:12,c:1e6,f:3.6,d:l=>`Alle Kabel verdienen ${l*20+20} % mehr.`},
 serie:{g:'Halle',n:'Im Fluss',m:5,c:1.5e7,f:6,r:['takt',2],d:l=>`Schnelles Stecken hintereinander bringt bis zu +${l*20+20} % Tempo.`},
 voll:{g:'Halle',n:'Schrankbonus',m:5,c:5e7,f:7,r:['takt',3],d:l=>`Volle Schränke verdienen ${l*30+50} % mehr.`},
 kuehl:{g:'Halle',n:'Luftfilter',m:4,c:8e7,f:7,r:['wasser',1],d:l=>`Schränke verstauben ${l*20+20} % langsamer.`},
 nacht:{g:'Halle',n:'Nachtbetrieb',m:3,c:2e8,f:9,d:l=>`Das Netz verdient bis zu ${l*4+8} Stunden weiter, wenn du weg bist.`},
 kurier:{g:'Roboter',n:'Kurier-Tuning',m:5,c:4e7,f:6,x:'robo',d:l=>`Dein reparierter Roboter arbeitet ${l*35+35} % schneller.`},
 steck:{g:'Roboter',n:'Schienen-Bot',m:6,c:4e8,f:4.6,d:l=>`${l+1} ${l?'Bots fahren':'Bot fährt'} auf den Trassen und ${l?'stecken':'steckt'} Kabel ein.`},
 tempo:{g:'Roboter',n:'Bessere Motoren',m:6,c:9e8,f:4.8,r:['steck',1],d:l=>`Schienen-Bots sind ${l*25+25} % schneller.`},
 putz:{g:'Roboter',n:'Putz-Bot',m:3,c:3e8,f:7,r:['wasser',1],d:l=>`${l+1} ${l?'Bots halten':'Bot hält'} die Schränke sauber.`},
 mech:{g:'Roboter',n:'Mechaniker-Bot',m:2,c:3e9,f:10,r:['schluessel',2],d:l=>l?'Der Mechaniker arbeitet doppelt so schnell.':'Repariert defekte Schränke ganz allein.'}};
const EINH=['B','KB','MB','GB','TB','PB','EB'];
function fmt(v){let i=0;while(v>=999.5&&i<6){v/=1000;i++}return v.toLocaleString('de-DE',{maximumFractionDigits:!i?0:v<10?2:v<100?1:0})+' '+EINH[i]}
function zufall(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mische=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* Halle erzeugen: immer dieselbe, damit Spielstände passen */
const racks=[],kabel=[];
{const r=zufall(4711),tp=[0,0,0,0,1,1,2,2,3,4,5];
 for(let i=0;i<SCHRAENKE;i++){const row=i/PRO_REIHE|0,k=i%PRO_REIHE;racks.push({i,row,k,sek:row/4|0,code:BUCHST[row]+'ABCDE'[k],typ:i<2?0:tp[r()*tp.length|0],col:FARBEN[(i*3+row)%10],name:DIENSTE[(i*7+row)%DIENSTE.length],kaputt:i>4&&r()<.14,start:false,staub:0,pay:0,n:0,wasch:0})}
 racks.forEach(x=>x.start=x.kaputt);
 const pool=[],ziehe=(l)=>{let s=0;l.forEach(a=>s+=ARTEN[a].w);s*=r();for(const a of l)if((s-=ARTEN[a].w)<=0)return a;return l[0]};
 for(let w=0;w<REIHEN;w++){const p=mische([...Array(PRO_REIHE*PORTS)].map((_,i)=>w*200+i),r);
  for(let i=0;i<190;i+=2){const t=TYPEN[racks[p[i]/40|0].typ].a;kabel.push({a:p[i],b:p[i+1],art:ziehe(t)})}pool.push(...p.slice(190))}
 mische(pool,r);for(let i=0;i<pool.length;i+=2){const z=r();kabel.push({a:pool[i],b:pool[i+1],art:z<.84?5:z<.97?6:7})}
 mische(kabel,r);kabel.forEach((c,i)=>{c.i=i;c.haufen=i%6;c.knoten=r()<.1;c.st=0;c.p=[0,0]})}
const rackVon=p=>racks[p/PORTS|0],portName=p=>rackVon(p).code+(p%PORTS+1),form=p=>{const f=TYPEN[rackVon(p).typ].f;return f[((p%PORTS)/5|0)%f.length]};
/* Spielstand */
const neu=()=>({v:3,b:0,all:0,lv:{},ok:'',kap:null,staub:null,robo:0,done:0,rep:0,mute:false,t:Date.now(),zeit:0,etappe:0,ende:0});
let S=neu();
const L=id=>S.lv[id]||0,preis=id=>UPS[id].c*Math.pow(UPS[id].f*1.15,L(id)),
 offen=id=>{const u=UPS[id];return(!u.r||L(u.r[0])>=u.r[1])&&(!u.x||S[u.x])},kann=id=>offen(id)&&L(id)<UPS[id].m&&S.b>=preis(id);
let fluss=0,koffein=0;
const gesund=r=>r.kaputt?0:1-.4*r.staub;
function rate(){let s=0;for(const r of racks)if(r.pay)s+=r.pay*gesund(r)*(r.n===PORTS?1.2+.3*L('voll'):1);return s*1152*(1+.2*L('takt'))*(1+fluss)}
const tragkraft=()=>1+L('griff'),tempo=()=>4.4*(1+.08*L('schuh'))*(koffein>0?1.25:1),mitzug=()=>L('rechen')?L('rechen')+2*L('magnet'):0;
const verdiene=v=>{S.b+=v;S.all+=v};
