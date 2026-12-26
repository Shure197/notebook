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
/* Standorte: Schrankmix, Knotenanteil, Bezahlung, Lichtstimmung */
const ORTE=[{n:'Hamburg',kn:.1,pay:1,h:0x97a2b6,o:0xff8420,l:0xf3f6ff},{n:'Reykjavík',kn:.16,pay:3,h:0x8fb2c4,o:0x35c8ff,l:0xe4f4ff,tp:[0,1,1,2,2,3,3,3,4,5]},{n:'Nairobi',kn:.22,pay:8,h:0xb8a48c,o:0xffb347,l:0xffeccf,tp:[0,1,2,2,4,4,4,5,5,3]},{n:'Singapur',kn:.3,pay:20,h:0x8fb09e,o:0x3dff9a,l:0xeafff2,tp:[0,2,2,3,3,4,5,5,5,5]},{n:'São Paulo',kn:.36,pay:50,h:0xa796b8,o:0xff4f9a,l:0xffeefa,tp:[0,1,2,3,3,4,4,5,5,5]}];
const CAT=[1,1.4,1.9,2.5,3.2,4],CATN=['Cat 5','Cat 6','Cat 7','Cat 8','Glas','Glas Pro'],LEIST=[10,20,32,48,80],HAUPT=5,ZIEL=KABEL+HAUPT;
const viel=(l,a,b)=>l?b:a;
const UPS={ // g Gruppe, m Stufen, c Preis, f Faktor, r Voraussetzung, k Bausatz (kommt in die Ausgabe)
 schuh:{g:'Körper',n:'Laufschuhe',m:12,c:6e4,f:3.4,d:l=>`Du läufst ${l*7+7} % schneller.`},
 griff:{g:'Körper',n:'Griffkraft',m:8,c:1.8e5,f:4.2,d:l=>`Kabel ziehen dich ${l*10+10} % weniger zurück.`},
 gurt:{g:'Körper',n:'Gürtelclips',m:5,c:6e5,f:7.5,r:['griff',1],d:l=>`Du trägst ${l+2} Kabel gleichzeitig.`},
 haken:{g:'Körper',n:'Kabelhaken',m:5,c:4e6,f:7,r:['gurt',1],d:l=>`Du greifst und steckst aus ${((l+1)*.6).toLocaleString('de-DE')} m mehr Entfernung.`},
 rolle:{g:'Körper',n:'Kabeltrommel',m:4,c:6e8,f:4.5,r:['gurt',2],d:l=>`Rollt schleifendes Kabel auf. Du wirst ${l*15+15} % weniger gebremst.`},
 beide:{g:'Körper',n:'Beide Hände',m:2,c:8e9,f:6,r:['rolle',1],d:l=>l?'Alle Kabel bremsen dich nur noch halb so stark.':'Das erste Kabel in deiner Hand bremst gar nicht mehr.'},
 riemen:{g:'Körper',n:'Kabelriemen',m:4,c:6e9,f:4.5,r:['gurt',2],d:l=>l<3?`${l+2} Kabel zum selben Schrank zählen nur als eins.`:'5 Kabel zur selben Reihe zählen nur als eins.'},
 ruhe:{g:'Körper',n:'Ruhige Hand',m:5,c:1.5e6,f:6.5,d:()=>'Der grüne Bereich bei Knoten und Schrauben wird breiter.'},
 wickel:{g:'Körper',n:'Sauber wickeln',m:3,c:1.2e7,f:8,r:['ruhe',1],d:l=>`${l*20+20} % weniger Kabel kommen verknotet aus dem Haufen.`},
 spray:{g:'Körper',n:'Knotenspray',m:4,c:4e7,f:6,r:['ruhe',1],d:l=>`${l*25+25} % der Knoten lösen sich von selbst.`},
 schluessel:{g:'Werkzeug',n:'Schraubenschlüssel',m:3,c:4e5,f:16,d:l=>l?`Eine Schraube weniger pro Reparatur, also ${3-l}.`:'Repariert Schränke, Wandpaneele, Lüfter und Roboter.'},
 licht:{g:'Werkzeug',n:'Port-Licht',m:3,c:5e5,f:25,d:l=>['Der richtige Port leuchtet auf und du musst weniger genau zielen.','Du musst nur noch auf den richtigen Schrank schauen.','Alle passenden Kabel in deiner Hand gehen auf einmal rein.'][l]||''},
 strahl:{g:'Werkzeug',n:'Leitstrahl',m:2,c:1.2e6,f:34,d:l=>l?'Eine Lichtsäule steht über deinem Zielschrank.':'Ein Pfeil zeigt dir immer den Weg zum nächsten Ziel.'},
 scan:{g:'Werkzeug',n:'Port-Scanner',m:3,c:9e8,f:5,r:['strahl',2],d:l=>`Bis zu ${l+2} Ziele bekommen gleichzeitig eine Lichtsäule.`},
 wasser:{g:'Werkzeug',n:'Hochdruckreiniger',m:4,c:4e6,f:11,d:l=>l?'Putzt breiter und schneller.':'Entfernt Staub von Schränken und Flecken vom Boden. Staub bremst bis zu 40 %.'},
 rechen:{g:'Werkzeug',n:'Rechen',m:4,c:3e7,f:8,r:['gurt',2],d:l=>`Ein Griff zieht bis zu ${l+1} weitere Kabel aus demselben Bereich mit.`},
 magnet:{g:'Werkzeug',n:'Magnet',m:4,c:2.5e9,f:7,r:['rechen',2],d:l=>`Der Rechen greift ${l*2+2} Kabel mehr und nimmt zuerst Kabel derselben Reihe.`},
 wagen:{g:'Werkzeug',n:'Kabelwagen',m:5,c:5e9,f:4.5,r:['gurt',3],d:l=>`Ein Wagen zum Schieben mit Platz für ${l*4+6} weitere Kabel.`},
 crimp:{g:'Werkzeug',n:'Crimpzange',m:5,c:3e9,f:5.5,d:l=>`Rüstet gesteckte Kabel auf ${CATN[l+1]} auf. Sie verdienen dann das ${CAT[l+1].toLocaleString('de-DE')}-Fache.`},
 schredder:{g:'Werkzeug',n:'Schredder',m:1,c:4e9,f:1,r:['crimp',1],d:()=>'Steht am Turm und macht aus Kabelresten vom Crimpen Bytes.'},
 lift:{g:'Werkzeug',n:'Hebebühne',m:3,c:2e9,f:6,r:['schluessel',1],d:l=>['Bringt dich auf den unteren Steg. Dort stehen kaputte Lüfter, die gut bezahlt werden.','Fährt bis zum oberen Steg.','Fährt doppelt so schnell.'][l]||''},
 binder:{g:'Kabel',n:'Kabelbinder',m:999,c:6e8,f:1,w:1,d:()=>`Eine Packung mit ${50+[0,25,50,100][L('pack')]} Bindern. Lose Kabel machen Schränke heiß und rutschen heraus.`},
 buendel:{g:'Kabel',n:'Bündelbinder',m:1,c:9e9,f:1,d:()=>'Ein Binder reicht für alle losen Kabel eines Schranks.'},
 schnell:{g:'Kabel',n:'Schnellbinder',m:3,c:4e9,f:5,d:l=>`Bindet ${l*2+3} Kabel mit einem Griff fest.`},
 pack:{g:'Kabel',n:'Größere Packungen',m:3,c:6e9,f:4,d:l=>`${[75,100,150][l]} Binder pro Packung.`},
 auto:{g:'Kabel',n:'Selbstverleger',m:1,c:6e10,f:1,r:['buendel',1],d:()=>'Neue Kabel binden sich beim Einstecken selbst fest. Das braucht 2 Binder.'},
 durch:{g:'Kabel',n:'Durchbinder',m:1,c:4e11,f:1,r:['auto',1],d:()=>'Bindest du ein Ende fest, hält das andere gleich mit. Neue Kabel brauchen nur 1 Binder.'},
 reihe:{g:'Halle',n:'Nächste Reihe',m:14,c:9e7,f:1.72,d:l=>`Öffnet Reihe ${BUCHST[l+6]} mit 5 Schränken und neuen Kabeln.`},
 takt:{g:'Halle',n:'Leitungstempo',m:12,c:1e6,f:4,d:l=>`Alle Kabel verdienen ${l*20+20} % mehr.`},
 serie:{g:'Halle',n:'Im Fluss',m:5,c:1.5e7,f:7,r:['takt',2],d:l=>`Schnelles Stecken hintereinander bringt bis zu +${l*20+20} % Tempo.`},
 voll:{g:'Halle',n:'Schrankbonus',m:5,c:5e7,f:8,r:['takt',3],d:l=>`Volle Schränke verdienen ${l*30+50} % mehr.`},
 strom:{g:'Halle',n:'Stromaggregat',m:15,c:1.2e8,f:1.62,k:1,d:()=>'Bausatz. Stell ihn in den Bereich, in dem der Strom knapp ist.'},
 leistung:{g:'Halle',n:'Mehr Leistung',m:4,c:5e8,f:11,r:['schluessel',1],d:l=>`Jedes Aggregat kann ${LEIST[l+1]} statt ${LEIST[l]} kW liefern. Du musst es danach mit dem Schraubenschlüssel umbauen.`},
 klima:{g:'Halle',n:'Klimagerät',m:20,c:9e7,f:1.5,k:1,d:()=>'Bausatz. Kühlt den Bereich, in dem du es aufstellst.'},
 kuehl:{g:'Halle',n:'Bessere Kühlung',m:3,c:6e8,f:7,r:['klima',1],d:l=>`Klimageräte kühlen ${l*35+35} % stärker.`},
 wkuehl:{g:'Halle',n:'Wasserkühlung',m:3,c:4e10,f:4,r:['kuehl',2],d:l=>`Alle Schränke werden ${l*12+12} % weniger heiß.`},
 kaelte:{g:'Halle',n:'Kältemaschine',m:4,c:3e10,f:4,r:['kuehl',1],d:l=>`Jeder Bereich bekommt ${l*10+10} kW Kühlung dazu.`},
 tuer:{g:'Halle',n:'Gangtüren',m:10,c:8e9,f:1.5,k:1,r:['klima',4],d:()=>'Bausatz für einen Gang. Hält kalte Luft an 10 Schränken.'},
 autok:{g:'Halle',n:'Automatische Kühlung',m:1,c:8e11,f:1,r:['kaelte',2],d:()=>'Verteilt die gesamte Kühlung von selbst dorthin, wo es heiß wird.'},
 sprink:{g:'Halle',n:'Sprinkler',m:2,c:2e9,f:12,d:l=>l?'Löscht Feuer schon nach 5 Sekunden.':'Löscht Feuer nach 20 Sekunden von selbst.'},
 filter:{g:'Halle',n:'Luftfilter',m:4,c:8e7,f:8,r:['wasser',1],d:l=>`Schränke verstauben ${l*20+20} % langsamer.`},
 wall:{g:'Halle',n:'Firewall',m:3,c:1.5e9,f:8,d:l=>`${l*25+25} % weniger Störungen in den Schränken.`},
 gpu:{g:'Halle',n:'Grafikkarten',m:40,c:3e9,f:1.22,k:1,d:()=>'Eine Kiste für einen Grafik-Schrank. Jede verdoppelt seinen Grundverdienst, höchstens 4 pro Schrank.'},
 nacht:{g:'Halle',n:'Nachtbetrieb',m:3,c:2e8,f:10,d:l=>`Das Netz verdient bis zu ${l*4+8} Stunden weiter, wenn du weg bist.`},
 riser:{g:'Linie',n:'Kabelaufzug',m:6,c:3e8,f:4.4,k:1,d:l=>l<3?'Bausatz für einen Haufen. Gib ihm deine Kabel, er steckt das erste Ende selbst ein.':l===3?'Bausatz. Ab jetzt stecken alle Aufzüge beide Enden selbst ein.':'Bausatz für einen weiteren Haufen. Alle Aufzüge werden schneller.'},
 arm:{g:'Linie',n:'Greifarm',m:6,c:1.2e10,f:3.2,r:['riser',4],d:l=>`${viel(l,'Ein Aufzug bekommt',l+1+' Aufzüge bekommen')} einen Arm, der selbst Kabel aus dem Haufen holt.`},
 band:{g:'Linie',n:'Förderband',m:20,c:4e9,f:1.45,r:['arm',1],d:l=>`Alle Greifarme arbeiten ${l*6+6} % schneller.`},
 korb:{g:'Linie',n:'Eingabekorb',m:8,c:5e9,f:2.4,r:['riser',1],d:l=>`Jeder Aufzug nimmt ${l*3+6} Kabel mehr auf einmal an.`},
 rippen:{g:'Linie',n:'Kühlrippen',m:3,c:9e9,f:8,r:['riser',3],d:l=>`Aufzüge laufen ${l*25+25} % schneller.`},
 sort:{g:'Linie',n:'Sortierer',m:7,c:1e10,f:2.6,r:['arm',1],d:l=>`Arme greifen zuerst wertvolle Kabel und sind ${l*8+8} % schneller.`},
 puffer:{g:'Linie',n:'Pufferregal',m:20,c:9e9,f:1.4,r:['sort',1],d:l=>`Die Linie arbeitet ${l*4+4} % schneller, weil nichts mehr staut.`},
 tester:{g:'Linie',n:'Kabeltester',m:5,c:2e10,f:2.8,r:['arm',1],d:l=>l?`${l*20+20} % der Kabel von der Linie kommen schon festgebunden an.`:'Die Linie löst Knoten selbst. 20 % der Kabel kommen schon festgebunden an.'},
 cstat:{g:'Linie',n:'Crimpstation',m:5,c:3e10,f:3.4,r:['arm',1],d:l=>`Kabel von der Linie kommen als ${CATN[l+1]} an.`},
 kran:{g:'Linie',n:'Haufenkran',m:6,c:1e11,f:2.8,r:['arm',2],d:l=>`Ein Kran hilft den Armen: ${l*25+25} % schneller. Leere Linien holen Kabel von anderen Haufen.`},
 kurier:{g:'Roboter',n:'Kurier-Tuning',m:5,c:4e7,f:7,x:'robo',d:l=>`Dein reparierter Roboter arbeitet ${l*35+35} % schneller.`},
 steck:{g:'Roboter',n:'Schienen-Bot',m:6,c:7e8,f:5.3,d:l=>`${l+1} ${l?'Bots fahren':'Bot fährt'} auf den Trassen und ${l?'stecken':'steckt'} Kabel ein.`},
 tempo:{g:'Roboter',n:'Bessere Motoren',m:6,c:1.5e9,f:5.5,r:['steck',1],d:l=>`Schienen-Bots sind ${l*25+25} % schneller.`},
 putz:{g:'Roboter',n:'Putz-Bot',m:5,c:5e8,f:6,r:['wasser',1],d:l=>`${l+1} ${l?'Bots halten':'Bot hält'} die Schränke sauber.`},
 mech:{g:'Roboter',n:'Mechaniker-Bot',m:2,c:5e9,f:11,r:['schluessel',2],d:l=>l?'Der Mechaniker arbeitet doppelt so schnell.':'Repariert defekte Schränke ganz allein.'},
 dock:{g:'Roboter',n:'Ladestationen',m:3,c:1e10,f:6,r:['steck',1],d:l=>`Alle Roboter sind ${l*15+15} % schneller.`},
 pflege:{g:'Roboter',n:'Pflege-Bot',m:1,c:3e11,f:1,r:['putz',2],d:()=>'Putz-Bots drücken lose Stecker fest, löschen Feuer und schalten Sicherungen ein.'},
 roller:{g:'Extras',n:'E-Roller',m:3,c:6e7,f:10,d:l=>`Mit dem Roller bist du ${[1.7,2.1,2.5][l]||''}-mal so schnell. Zum Stecken steigst du von selbst ab.`},
 sprung:{g:'Extras',n:'Sprungfedern',m:4,c:1.5e6,f:9,d:l=>`Du springst ${l*40+80} cm hoch.`},
 sinn:{g:'Extras',n:'Knotengespür',m:3,c:2.1e7,f:10,d:l=>['Verknotete Kabel leuchten im Haufen.','Du siehst sie auch aus der Ferne.','Du ziehst Knoten nur noch, wenn du sie direkt anzielst.'][l]||''},
 warm:{g:'Extras',n:'Wärmekamera',m:1,c:1.2e8,f:1,d:()=>'Zeigt, welche Schränke heiß sind.'},
 tablet:{g:'Extras',n:'Tablet',m:1,c:6e9,f:1,d:()=>'Öffnet den Leitstand überall. Du kannst Sicherungen aus der Ferne einschalten.'},
 regal:{g:'Extras',n:'Lagerregal',m:4,c:2.4e8,f:6,d:l=>`Platz für ${l*2+2} Getränke, die du später trinken kannst.`}};
const EINH=['B','KB','MB','GB','TB','PB','EB'];
function fmt(v){let i=0;while(v>=999.5&&i<6){v/=1000;i++}return v.toLocaleString('de-DE',{maximumFractionDigits:!i?0:v<10?2:v<100?1:0})+' '+EINH[i]}
function zufall(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mische=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* Halle erzeugen: immer dieselbe, damit Spielstände passen */
const racks=[],kabel=[];
function baueHalle(ort){racks.length=kabel.length=0;const O=ORTE[ort],r=zufall(4711+ort*97),tp=O.tp||[0,0,0,0,1,1,2,2,3,4,5];
 for(let i=0;i<SCHRAENKE;i++){const row=i/PRO_REIHE|0,k=i%PRO_REIHE;racks.push({i,row,k,sek:row/4|0,code:BUCHST[row]+'ABCDE'[k],typ:i<2?0:tp[r()*tp.length|0],col:FARBEN[(i*3+row)%10],name:DIENSTE[(i*7+row)%DIENSTE.length],kaputt:i>4&&r()<.14,start:false,staub:0,pay:0,n:0,xf:1,T:22,lo:0,ti:0,feuer:0,los:null})}
 racks.forEach(x=>x.start=x.kaputt);
 const pool=[],ziehe=(l)=>{let s=0;l.forEach(a=>s+=ARTEN[a].w);s*=r();for(const a of l)if((s-=ARTEN[a].w)<=0)return a;return l[0]};
 for(let w=0;w<REIHEN;w++){const p=mische([...Array(PRO_REIHE*PORTS)].map((_,i)=>w*200+i),r);
  for(let i=0;i<190;i+=2){const t=TYPEN[racks[p[i]/40|0].typ].a;kabel.push({a:p[i],b:p[i+1],art:ziehe(t)})}pool.push(...p.slice(190))}
 mische(pool,r);for(let i=0;i<pool.length;i+=2){const z=r();kabel.push({a:pool[i],b:pool[i+1],art:z<.84?5:z<.97?6:7})}
 mische(kabel,r);kabel.forEach((c,i)=>{c.i=i;c.haufen=i%6;c.knoten=r()<O.kn;c.st=0;c.p=[0,0];c.cat=0;c.tie=0;c.los=0})}
baueHalle(0);
const rackVon=p=>racks[p/PORTS|0],portName=p=>rackVon(p).code+(p%PORTS+1),form=p=>{const f=TYPEN[rackVon(p).typ].f;return f[((p%PORTS)/5|0)%f.length]};
/* Spielstand */
const neu=()=>({v:3,b:0,all:0,lv:{},ok:'',kap:null,staub:null,robo:0,done:0,rep:0,mute:false,t:Date.now(),zeit:0,etappe:0,ende:0,m:4,ort:0,orte:0,bind:0,reste:0,paket:[],haupt:[0,0,0,0,0],aus:[0,0,0,0,0],bau:{strom:[[0],[0],[0],[0],[0]],klima:[0,0,0,0,0],riser:[0,0,0,0,0,0],tuer:Array(10).fill(0),gpu:{}},jobs:{},z:{kn:0,st:0,fe:0,pu:0},trank:[]});
let S=neu();
const L=id=>S.lv[id]||0,preis=id=>UPS[id].c*Math.pow(UPS[id].f,L(id)),
 offen=id=>{const u=UPS[id];return(!u.r||L(u.r[0])>=u.r[1])&&(!u.x||S[u.x])},kann=id=>offen(id)&&L(id)<UPS[id].m&&S.b>=preis(id);
let fluss=0,koffein=0;
const gesund=r=>r.kaputt?0:1-.4*r.staub;
function rate(){let s=0;for(const r of racks)if(r.pay)s+=r.pay*gesund(r)*r.xf*(r.n===PORTS?1.2+.3*L('voll'):1);return s*1152*ORTE[S.ort].pay*(1+.2*L('takt'))*(1+fluss)}
/* Zertifikate: dauerhafte Belohnungen */
const ZERT=[{k:'kn',n:'Knotenmeister',z:25,t:'Knoten gelöst',b:'Grüner Bereich 10 % breiter'},{k:'st',n:'Netzwerker',z:250,t:'Kabel selbst gesteckt',b:'10 % schneller laufen'},{k:'rep',n:'Werkstattprofi',z:15,t:'Reparaturen',b:'Reparaturen zahlen doppelt'},{k:'fe',n:'Brandschutz',z:8,t:'Feuer gelöscht',b:'Löschen geht doppelt so schnell'},{k:'pu',n:'Saubere Halle',z:30,t:'Schränke und Flecken geputzt',b:'Putzen zahlt doppelt'}];
const zert=k=>{const z=ZERT.find(z=>z.k===k);return(k==='rep'?S.rep:S.z[k])>=z.z};
let wasserT=0,energieT=0,faehrt=0; // faehrt: 0 zu Fuß, 1 Roller, 2 Wagen
const reiheOffen=w=>w<6+L('reihe'),frei=c=>reiheOffen(c.a/200|0)&&reiheOffen(c.b/200|0);
const tragkraft=()=>1+L('gurt')+(faehrt===2?2+4*L('wagen'):0),tempo=()=>4.4*(1+.07*L('schuh'))*(koffein>0?1.25:1)*(zert('st')?1.1:1),mitzug=()=>L('rechen')?L('rechen')+2*L('magnet'):0;
const verdiene=v=>{S.b+=v;S.all+=v};
