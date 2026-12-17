/* SafeRide (design_system_v1020) — mobile prototype, demo data only. */
(function(){
'use strict';
/* ================= icons (line, 24 grid, round caps) ================= */
var ICONS={
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 minus:'<path d="M5 12h14"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 out:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 back:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 home:'<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
 car:'<path d="M6 11l1.5-4.2A2 2 0 0 1 9.4 5.5h5.2a2 2 0 0 1 1.9 1.3L18 11"/><rect x="3" y="11" width="18" height="6.5" rx="2"/><path d="M6.5 17.5V20M17.5 17.5V20"/><circle cx="7.5" cy="14.2" r=".9"/><circle cx="16.5" cy="14.2" r=".9"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c3 0 4.5 2 4.5 4.5"/>',
 sparkle:'<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
 ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18"/><path d="M5.5 5.5c4 3 4 10 0 13M18.5 5.5c-4 3-4 10 0 13"/>',
 judo:'<circle cx="12" cy="5" r="2.5"/><path d="M8 21l2.5-7M16 21l-2.5-7M5.5 10.5l6.5 2.5 6.5-2.5M9 14h6"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.7-1.5.3-3 2-3H18a3 3 0 0 0 3-3c0-5-4-10-9-10z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/>',
 music:'<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="16" r="2.5"/>',
 chevron:'<path d="M15 5l-7 7 7 7"/>',
 fwd:'<path d="M9 5l7 7-7 7"/>',
 up:'<path d="M5 15l7-7 7 7"/>',down:'<path d="M5 9l7 7 7-7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
 send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 phone:'<path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 mega:'<path d="M3 10v4l12 5V5z"/><path d="M7 15l1 5h3l-1-4"/><path d="M18 9c1.5 1 1.5 5 0 6"/>',
 sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'
};
function ic(n,s,w){return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'+(s?' style="width:'+s+'px;height:'+s+'px"':'')+'>'+(ICONS[n]||'')+'</svg>'}

/* ================= static data ================= */
var DAYS=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];
var AREAS=['רמת אביב','רמת גן','תל אביב מרכז','פלורנטין','נווה צדק'];
/* "live" version: open index.html?live=1. The same demo, but the basketball rides are dated TODAY and the judo rides TOMORROW (real dates from the device clock), so a driver can try "התחלת הסעה" on a real day. Separate localStorage key, so it never mixes with the normal demo. */
/* "super user" version: open index.html?super=1. Starts logged in as Oded, shows a view switcher (driving parent / manager / child) in every header, and loads demo data with every state of rides, requests, messages and accounts. Own storage key, so the normal demo is not touched. */
var SUPER=/[?&]super=1(&|$)/.test(location.search);
var LIVE=!SUPER&&/[?&]live=1(&|$)/.test(location.search);
/* Oded (always on since t53; before that only with ?full=1). Adds a user named עודד who is a licensed driving parent with a child in every activity, and who can switch (demo dialog) between parent, admin and child views, so every action in the app can be tried from one login. Own storage key. Can be combined with live=1. */
var FULL=true;
var LD=(function(){var t=new Date(),d0=dstr(t),d1=dstr(dayAdd(t,1)),d2=dstr(dayAdd(t,2)),y=dstr(dayAdd(t,-1));
 return {d0:d0,d1:d1,d2:d2,y:y,w0:DAYS[t.getDay()],w1:DAYS[dayAdd(t,1).getDay()],w2:DAYS[dayAdd(t,2).getDay()]}})();
var CLOCKS=SUPER?[
 {k:'a',label:"11.11 · 16:40, באמצע הסעת ג'ודו",iso:'2026-11-11T16:40'},
 {k:'b',label:'11.11 · 08:00, בוקר',iso:'2026-11-11T08:00'},
 {k:'c',label:'11.11 · 18:30, אחרי החזור',iso:'2026-11-11T18:30'},
 {k:'d',label:'12.11 · למחרת',iso:'2026-11-12T09:00'}
]:LIVE?[
 {k:'a',label:'היום '+fd(LD.d0)+' · בוקר, לפני ההסעות',iso:LD.d0+'T08:00'},
 {k:'b',label:'היום · 17:12, אחרי ההלוך',iso:LD.d0+'T17:12'},
 {k:'c',label:'היום · 18:45, אחרי החזור',iso:LD.d0+'T18:45'},
 {k:'d',label:'מחר '+fd(LD.d1)+' · בוקר',iso:LD.d1+'T09:00'},
 {k:'e',label:"מחר · 18:30, אחרי ג'ודו",iso:LD.d1+'T18:30'}
]:[
 {k:'a',label:'8.11 · לפני ההסעות',iso:'2026-11-08T10:00'},
 {k:'b',label:'9.11 · 17:12, אחרי ההלוך',iso:'2026-11-09T17:12'},
 {k:'c',label:'9.11 · 18:45, אחרי החזור',iso:'2026-11-09T18:45'},
 {k:'d',label:'10.11 · למחרת',iso:'2026-11-10T09:00'},
 {k:'e',label:"11.11 · 18:30, אחרי ג'ודו",iso:'2026-11-11T18:30'}
];
var ROLES=[
 {k:'michal',name:'מיכל לוי',sub:'הורה · הילדים: נועם ומאיה',tint:'aqua'},
 {k:'sharon',name:'שרון ברק',sub:'הורה מסיע · הילד: גל',tint:'sky'},
 {k:'dana',name:'דנה כהן',sub:'הורה מסיע · הילד: רון',tint:'sky'},
 {k:'yael',name:'יעל מור',sub:'הורה מסיע · הילדה: תמר',tint:'sky'},
 {k:'noam',name:'נועם לוי',sub:'ילד',tint:'blush'},
 {k:'admin',name:'מנהל החוג',sub:'ניהול הורים, ילדים וחוגים',tint:'lilac'}
];
function seedAccounts(){
 return [
  {id:'ac1',type:'parent',who:'michal',email:'michal@example.com',active:true,pwSet:true},
  {id:'ac2',type:'parent',who:'sharon',email:'sharon@example.com',active:true,pwSet:true},
  {id:'ac3',type:'parent',who:'dana',email:'dana@example.com',active:true,pwSet:true},
  {id:'ac4',type:'parent',who:'yael',email:'yael@example.com',active:true,pwSet:true},
  {id:'ac5',type:'kid',who:'noam',email:'noam@example.com',active:true,pwSet:true},
  {id:'ac6',type:'admin',who:'admin',email:'admin@example.com',active:true,pwSet:true}
 ];
}
function addOded(o){
  o.parents.oded={id:'oded',name:'עודד',first:'עודד',last:'',phone:'050-0000008',email:'oded@example.com',addr:'רחוב הדוגמה 8',city:'תל אביב-יפו',area:'רמת אביב',drive:true,lic:1,ins:1,bg:1,ver:'13.12.2026',child:'ori'};
  o.kids.ori={id:'ori',name:'אורי',acts:['bb','judo','art'],city:'תל אביב-יפו',area:'רמת אביב',parent:'oded',addr:'רחוב הדוגמה 8',notes:'',active:true,age:9,gender:'m'};
  o.accounts.unshift({id:'ac8',type:'kid',who:'ori',email:'ori@example.com',active:true,pwSet:true});
  o.accounts.unshift({id:'ac7',type:'parent',who:'oded',email:'oded@example.com',active:true,pwSet:true});
}
/* the data of the ?super=1 version: one place for every state the app can show. "Now" is Wednesday 11.11.2026 16:40. */
function addSuper(o){
 var TA='תל אביב-יפו',RA='רמת אביב';
 function A(id,name,full,icon,day,start,end){o.acts[id]={id:id,name:name,full:full,place:'מרכז קהילתי, '+RA,addr:'רחוב הדוגמה 20',city:TA,days:[day],start:start,end:end,icon:icon}}
 A('swim','שחייה','חוג שחייה','sparkle','חמישי','15:00','16:00');
 A('music','מוזיקה','חוג מוזיקה','music','חמישי','18:00','19:00');
 A('chess','שחמט','חוג שחמט','grid','שישי','09:00','10:00');
 A('dance','ריקוד','חוג ריקוד','music','שישי','10:30','11:30');
 A('tennis','טניס','חוג טניס','ball','שישי','12:00','13:00');
 A('robot','רובוטיקה','חוג רובוטיקה','sliders','שישי','13:30','14:30');
 /* children */
 o.kids.ori.acts=['bb','judo','art','swim','music','chess','dance','tennis','robot'];
 o.kids.noga={id:'noga',name:'נוגה',acts:['judo','art','dance'],city:TA,area:RA,parent:'oded',addr:'רחוב הדוגמה 8',notes:'',active:true,age:7,gender:'f'};
 o.kids.maya.acts=['bb','art','judo'];o.kids.ron.acts=['art','judo'];o.kids.tamar.acts=['art','bb'];o.kids.yuval.acts=['bb','judo'];o.kids.gal.acts=['bb','art'];
 /* manager states: a rejected parent, an inactive child, a child without a parent, a suspended account and an account without a password */
 o.parents.tal={id:'tal',name:'טל אבני',phone:'050-0000009',email:'tal@example.com',addr:'רחוב הדוגמה 9',city:TA,area:'פלורנטין',drive:false,lic:0,ins:0,bg:0,ver:'1.11.2026',child:'shir'};
 o.kids.shir={id:'shir',name:'שיר אבני',acts:['art'],city:TA,area:'פלורנטין',parent:'tal',addr:'רחוב הדוגמה 9',notes:'אלרגיה לבוטנים',active:false,age:8,gender:'f'};
 o.kids.lior={id:'lior',name:'ליאור שדה',acts:[],city:TA,area:RA,parent:null,addr:'רחוב הדוגמה 10',notes:'',active:true,age:6,gender:'m'};
 o.accounts.push({id:'ac9',type:'parent',who:'merav',email:'merav@example.com',active:false,pwSet:true});
 o.accounts.push({id:'ac10',type:'parent',who:'or',email:'or@example.com',active:true,pwSet:false});
 /* rides: id, direction, class, day of November, time, driver, seats, driver's child, status */
 o.rides=[];o.reqs=[];
 function R(id,dir,a,day,time,driver,total,dchild,status,arr){
  var date='2026-11-'+String(day).padStart(2,'0'),x={id:id,dir:dir,act:a,date:date,time:time,driver:driver,area:RA,total:total,free:total,dchild:dchild||null,status:status||'open',arr:{}};
  if(x.status==='completed')x.doneAt=new Date(date+'T'+time).getTime()+45*60000,x.doneAt=new Date(x.doneAt).toISOString();
  for(var k in arr||{}){x.arr[k]={};x.arr[k][arr[k]+'_at']=new Date(date+'T'+time).toISOString()}
  o.rides.push(x);
 }
 function Q(id,kid,a,out,back,so,sb,end){o.reqs.push({id:id,parent:o.kids[kid].parent,child:kid,act:a,out:out,back:back,so:so,sb:sb,end:end||null})}
 /* last week: history (completed, cancelled) */
 R('s1','to','bb',2,'17:00','oded',4,'ori','completed',{ori:'child'});
 R('s2','from','bb',2,'18:30','oded',4,'ori','completed',{ori:'guardian'});
 R('s3','to','art',5,'16:00','oded',4,'noga','cancelled');
 /* this week, already past: completed, not reported as finished, cancelled */
 R('s4','from','art',8,'17:15','oded',3,'noga','completed');
 R('s5','to','bb',9,'17:00','oded',4,'ori','completed',{ori:'child',yuval:'guardian'});
 R('s6','from','bb',9,'18:30','oded',4,'ori','open');
 R('s7','to','swim',10,'15:00','oded',4,null,'cancelled');
 /* today: Oded drives נוגה (in progress, then the way back), יעל drives אורי */
 R('s8','to','judo',11,'16:30','oded',4,'noga','open',{maya:'guardian'});
 R('s9','from','judo',11,'17:45','oded',4,'noga');
 R('s10','to','judo',11,'16:30','yael',4,null);
 R('s11','from','judo',11,'17:45','yael',2,null);
 /* tomorrow: a full ride, a ride with one seat and two requests, and rides of other drivers */
 R('s12','to','art',12,'16:00','oded',3,'noga');
 R('s13','from','art',12,'17:15','oded',2,'noga');
 R('s14','to','art',12,'16:00','sharon',3,null);
 R('s15','from','art',12,'17:15','dana',4,null);
 R('s16','to','swim',12,'15:00','yael',3,null);
 R('s17','from','swim',12,'16:00','dana',3,null);
 R('s18','to','music',12,'18:00','sharon',3,null);
 R('s19','from','music',12,'19:00','yael',3,null);
 /* Friday: cancelled by the driver, several options to join, only one direction */
 R('s20','to','chess',13,'09:00','sharon',3,null,'cancelled');
 R('s21','from','chess',13,'10:00','dana',3,null);
 R('s22','to','dance',13,'10:30','sharon',3,null);
 R('s23','to','dance',13,'10:30','dana',2,null);
 R('s24','from','dance',13,'11:30','yael',3,null);
 R('s25','to','tennis',13,'12:00','dana',3,null);
 /* coming weeks */
 R('s26','to','bb',16,'17:00','sharon',3,null);
 R('s27','to','bb',16,'17:00','dana',3,null);
 R('s28','from','bb',16,'18:30','yael',3,null);
 R('s29','to','robot',20,'13:30','oded',4,null);
 R('s30','from','tennis',20,'13:00','yael',3,null);
 R('s31','to','bb',23,'17:00','oded',4,'ori');
 R('s32','from','bb',23,'18:30','oded',4,'ori');
 R('s33','to','judo',25,'16:30','oded',3,'noga');
 /* Oded's children: settled, one side approved, both waiting, rejected, cancelled */
 Q('sq1','ori','judo','s10','s11','approved','approved');
 Q('sq2','ori','art','s14','s15','approved','pending');
 Q('sq3','ori','swim','s16','s17','pending','pending');
 Q('sq4','ori','music','s18','s19','rejected','rejected','back_rejected');
 Q('sq5','ori','chess','s20','s21','rejected','rejected','out_cancelled');
 /* other children: passengers in Oded's rides and requests waiting for him */
 Q('sq6','yuval','bb','s5','s6','approved','approved');
 Q('sq7','gal','bb','s5','s6','approved','approved');
 Q('sq8','maya','judo','s8','s9','approved','approved');
 Q('sq9','ron','judo','s8','s9','approved','approved');
 Q('sq10','yuval','judo','s10','s9','approved','pending');
 Q('sq11','noam','judo','s10','s11','approved','approved');
 Q('sq12','ron','art','s12','s15','approved','approved');
 Q('sq13','tamar','art','s12','s15','approved','approved');
 Q('sq14','maya','art','s14','s13','approved','pending');
 Q('sq15','noam','art','s14','s13','pending','pending');
 Q('sq16','tamar','bb','s31','s32','pending','pending');
 /* a request that waits on a ride that is already full */
 Q('sq17','gal','art','s12','s15','pending','pending');
 /* seats follow the approved children */
 o.rides.forEach(function(r){
  var taken=r.dchild?1:0;
  o.reqs.forEach(function(q){if(q.parent!==r.driver&&((q.out===r.id&&q.so==='approved')||(q.back===r.id&&q.sb==='approved')))taken++});
  r.free=Math.max(0,r.total-taken);if(r.status==='open'&&!r.free)r.status='full';
 });
 o.ann=[
  {id:'n1',title:'שינוי בשעת ההסעה',body:'ההסעה של חוג כדורסל תצא 10 דקות מוקדם יותר.',aud:'bb',status:'sent',when:'8.11'},
  {id:'n2',title:'אין חוגים בחנוכה',body:'בשבוע של חנוכה לא יתקיימו חוגים.',aud:'all',status:'sent',when:'9.11'},
  {id:'n3',title:"להביא חגורה לג'ודו",body:'מהשבוע מתאמנים עם חגורה.',aud:'judo',status:'sent',when:'10.11'},
  {id:'n4',title:'תערוכת סוף סמסטר',body:'ההורים מוזמנים לתערוכה בבית האמנות.',aud:'art',status:'sched',when:'15.11 09:00',at:'2026-11-15T09:00'},
  {id:'n5',title:'תשלום לסמסטר',body:'תזכורת להסדרת התשלום.',aud:'all',status:'sched',when:'18.11 08:00',at:'2026-11-18T08:00'}
 ];
 var n=o.talk.length;
 [['oded','bb',null,'09T19:05','תודה לכולם, ההלוך לכדורסל עבר חלק.'],
  ['yael','judo',null,'10T20:12',"מחר אני מסיעה לג'ודו הלוך וחזור."],
  ['admin','dance',null,'11T08:30','חוג ריקוד ביום שישי מתקיים כרגיל.'],
  ['oded','art','noga','11T09:15','יש אצלי הסעה מלאה מחר לאומנות, בדרך חזור נשאר מקום אחד.'],
  ['or','judo','yuval','11T12:40','שלחתי בקשה לחזור מהג׳ודו, תודה מראש.'],
  ['dana','swim',null,'11T15:02','אפשר להצטרף אליי בחזור מהשחייה מחר. שימו לב: להביא מגבת, כובע ים ובקבוק מים, ולהמתין ליד הכניסה הראשית.']
 ].forEach(function(m){o.talk.push({n:++n,from:m[0],act:m[1],kid:m[2],at:'2026-11-'+m[3],text:m[4]})});
 o.seq=100;
 return o;
}
function seed(){
 var o=seed0();
 if(FULL)addOded(o);
 if(SUPER)return addSuper(o);
 if(!LIVE)return o;
 var dt={r1:LD.d0,r2:LD.d0,r3:LD.d1,r4:LD.d1};
 o.rides.forEach(function(r){r.date=dt[r.id]});
 o.acts.bb.days=[LD.w0];o.acts.judo.days=[LD.w1];o.acts.art.days=[LD.w2];
 o.ann.forEach(function(a){a.when=fd(LD.y)});
 o.talk.forEach(function(m){m.at=LD.y+m.at.slice(10);m.text=m.text.replace('ביום שני','ביום '+LD.w0).replace('ביום רביעי','ביום '+LD.w1)});
 return o;
}
function seed0(){
 return {
  acts:{
   bb:{id:'bb',name:'כדורסל',full:'חוג כדורסל',place:'אולם הספורט, רמת אביב',addr:'רחוב הספורט 1',city:'תל אביב-יפו',days:['שני'],start:'17:00',end:'18:30',icon:'ball'},
   judo:{id:'judo',name:"ג'ודו",full:"חוג ג'ודו",place:'מתנ״ס רמת אביב',addr:'רחוב המתנ״ס 2',city:'תל אביב-יפו',days:['רביעי'],start:'16:30',end:'17:45',icon:'judo'},
   art:{id:'art',name:'אומנות',full:'חוג אומנות',place:'בית האמנות, רמת אביב',addr:'רחוב האמנות 3',city:'תל אביב-יפו',days:['חמישי'],start:'16:00',end:'17:15',icon:'palette'}
  },
  parents:{
   michal:{id:'michal',name:'מיכל לוי',phone:'050-0000001',email:'michal@example.com',addr:'רחוב הדוגמה 1',city:'תל אביב-יפו',area:'רמת אביב',drive:false,lic:0,ins:0,bg:0,ver:null,child:'noam'},
   sharon:{id:'sharon',name:'שרון ברק',phone:'050-0000002',email:'sharon@example.com',addr:'רחוב הדוגמה 2',city:'תל אביב-יפו',area:'רמת אביב',drive:true,lic:1,ins:1,bg:0,ver:'1.11.2026',child:'gal'},
   dana:{id:'dana',name:'דנה כהן',phone:'050-0000003',email:'dana@example.com',addr:'רחוב הדוגמה 3',city:'תל אביב-יפו',area:'רמת אביב',drive:true,lic:1,ins:1,bg:0,ver:'1.11.2026',child:'ron'},
   yael:{id:'yael',name:'יעל מור',phone:'050-0000004',email:'yael@example.com',addr:'רחוב הדוגמה 4',city:'רמת גן',area:'רמת גן',drive:true,lic:1,ins:1,bg:0,ver:'2.11.2026',child:'tamar'},
   or:{id:'or',name:'אור דגן',phone:'050-0000005',email:'or@example.com',addr:'רחוב הדוגמה 5',city:'תל אביב-יפו',area:'רמת אביב',drive:false,lic:0,ins:0,bg:0,ver:null,child:'yuval'},
   avi:{id:'avi',name:'אבי מזרחי',phone:'050-0000006',email:'avi@example.com',addr:'רחוב הדוגמה 6',city:'תל אביב-יפו',area:'פלורנטין',drive:false,lic:1,ins:0,bg:0,ver:null,child:null},
   merav:{id:'merav',name:'מירב כהן',phone:'050-0000007',email:'merav@example.com',addr:'רחוב הדוגמה 7',city:'תל אביב-יפו',area:'נווה צדק',drive:false,lic:0,ins:0,bg:0,ver:null,child:null}
  },
  kids:{
   noam:{id:'noam',name:'נועם לוי',acts:['bb','judo','art'],city:'תל אביב-יפו',area:'רמת אביב',parent:'michal',addr:'רחוב הדוגמה 1',notes:'',active:true,age:9,gender:'m'},
   gal:{id:'gal',name:'גל ברק',acts:['bb'],city:'תל אביב-יפו',area:'רמת אביב',parent:'sharon',addr:'רחוב הדוגמה 2',notes:'',active:true,age:8,gender:'m'},
   yuval:{id:'yuval',name:'יובל דגן',acts:['bb'],city:'תל אביב-יפו',area:'רמת אביב',parent:'or',addr:'רחוב הדוגמה 5',notes:'',active:true,age:9,gender:'m'},
   maya:{id:'maya',name:'מאיה לוי',acts:['bb','art'],city:'תל אביב-יפו',area:'רמת אביב',parent:'michal',addr:'רחוב הדוגמה 1',notes:'',active:true,age:7,gender:'f'},
   ron:{id:'ron',name:'רון כהן',acts:['art'],city:'תל אביב-יפו',area:'רמת אביב',parent:'dana',addr:'רחוב הדוגמה 3',notes:'',active:true,age:10,gender:'m'},
   tamar:{id:'tamar',name:'תמר מור',acts:['art'],city:'רמת גן',area:'רמת גן',parent:'yael',addr:'רחוב הדוגמה 4',notes:'',active:true,age:8,gender:'f'}
  },
  rides:[
   {id:'r1',dir:'to',act:'bb',date:'2026-11-09',time:'17:00',driver:'sharon',area:'רמת אביב',total:3,free:1,dchild:'gal',status:'open',arr:{}},
   {id:'r2',dir:'from',act:'bb',date:'2026-11-09',time:'18:30',driver:'dana',area:'רמת אביב',total:3,free:2,dchild:null,status:'open',arr:{}},
   {id:'r3',dir:'to',act:'judo',date:'2026-11-11',time:'16:30',driver:'yael',area:'רמת אביב',total:3,free:3,dchild:null,status:'open',arr:{}},
   {id:'r4',dir:'from',act:'judo',date:'2026-11-11',time:'17:45',driver:'yael',area:'רמת אביב',total:3,free:2,dchild:null,status:'open',arr:{}}
  ],
  reqs:[
   {id:'q1',parent:'or',child:'yuval',act:'bb',out:'r1',back:'r2',so:'approved',sb:'approved',end:null},
   {id:'q2',parent:'michal',child:'noam',act:'judo',out:'r3',back:'r4',so:'pending',sb:'approved',end:null}
  ],
  ann:[{id:'n1',title:'שינוי בשעת ההסעה',body:'ההסעה של חוג כדורסל תצא 10 דקות מוקדם יותר.',aud:'bb',status:'sent',when:'8.11'}],
  /* "לוח הודעות שיתופי" (talk): the parents' message wall. Plain text only. n = order (higher is newer). */
  talk:[
   {n:1,from:'dana',act:'bb',kid:null,at:'2026-11-08T07:55',text:'שלום לכולם, ביום שני אני יכולה להחזיר מהחוג בכדורסל. יש לי 2 מקומות פנויים.'},
   {n:2,from:'or',act:'bb',kid:'yuval',at:'2026-11-08T08:20',text:'תודה דנה! ליובל כבר סודרה הסעה.'},
   {n:3,from:'yael',act:'judo',kid:null,at:'2026-11-08T08:41',text:'ביום רביעי אני מסיעה לג׳ודו הלוך וחזור, יש מקום לעוד ילד.'},
   {n:4,from:'sharon',act:'bb',kid:'gal',at:'2026-11-08T09:10',text:'מזכירה שההסעה של חוג כדורסל יוצאת 10 דקות מוקדם יותר.'},
   {n:5,from:'michal',act:'judo',kid:'noam',at:'2026-11-08T09:32',text:'תודה יעל, שלחתי בקשה לג׳ודו.'},
   {n:6,from:'admin',act:'art',kid:null,at:'2026-11-08T10:05',text:'עדכון ממנהל החוג: חוג האמנות מתחיל מחר בשעה 17:00.'}
  ],
  accounts:seedAccounts(),
  seq:10
 };
}
/* ================= state + persistence ================= */
var KEY='saferide-v1020-test-d3'+(LIVE?'-live':'')+(SUPER?'-super2':'');
function load(){try{var j=JSON.parse(localStorage.getItem(KEY));if(j&&j.D&&j.D.rides)return j}catch(e){}return null}
var saved=load();
var D=saved?saved.D:seed();
if(!D.talk)D.talk=seed().talk;
if(!D.accounts)D.accounts=seedAccounts();
if(FULL&&!D.parents.oded)addOded(D);
var S={role:saved?saved.role:(SUPER?'oded':null),clock:saved?saved.clock:'a',theme:saved?saved.theme:'auto',motion:saved&&saved.motion||'auto',
 tab:'home',kidSel:'all',homeTab:'week',rideTab:null,view:null,modal:null,open:null,form:null,errs:{},q:{},annTab:'new',notifTab:'alerts',talkDraft:'',talkAct:'',admTab:'dash',sig:'',focus:null,joinAct:'',cards:{},futWeeks:8,flash:null};
S.chat={msgs:[],draft:''};
var T0=Date.now();
var root=document.getElementById('root');
function save(){try{localStorage.setItem(KEY,JSON.stringify({D:D,role:S.role,clock:S.clock,theme:S.theme,motion:S.motion}))}catch(e){}}
function applyTheme(){
 var dark=S.theme==='dark'||(S.theme==='auto'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
 document.documentElement.setAttribute('data-theme',dark?'dark':'light');
 document.documentElement.setAttribute('data-motion',S.motion==='on'?'on':'auto');
}
/* ================= helpers ================= */
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function now(){return new Date(CLOCKS.filter(function(x){return x.k===S.clock})[0].iso)}
function dstr(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function rdt(r){return new Date(r.date+'T'+r.time)}
function fd(date){var p=date.split('-');return (+p[2])+'.'+(+p[1])}
function dayOf(date){return DAYS[new Date(date+'T12:00').getDay()]}
function wd(date){return 'יום '+dayOf(date)+', '+fd(date)}
function hhmm(d){return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function ride(id){return D.rides.filter(function(r){return r.id===id})[0]}
function me(){return D.parents[S.role]||null}
function isKid(){return !!D.kids[S.role]&&!D.parents[S.role]}
function isAdmin(){return S.role==='admin'}
function kind(){return isAdmin()?'admin':isKid()?'kid':'parent'}
/* a parent can have several children. S.kidSel is 'all' or one child id, and it filters home, rides and notifications. kidOf = the selected child, or the first one when all are shown. */
function myKids(u){return u?kidsOf(u.id).map(function(id){return D.kids[id]}):[]}
function selKids(u){var ks=myKids(u);if(S.kidSel&&S.kidSel!=='all'){var s=ks.filter(function(k){return k.id===S.kidSel});if(s.length)return s}return ks}
function kidOf(u){return selKids(u)[0]||null}
/* the child of u who is registered to the class (pref first), or null */
function kidIn(u,actId,pref){var ks=myKids(u).filter(function(k){return k.acts.indexOf(actId)>=0});return ks.filter(function(k){return k.id===pref})[0]||ks[0]||null}
function kidNames(ks){var n=ks.map(function(k){return esc(first(k.name))});return n.length<2?n.join(''):n.slice(0,-1).join(', ')+' ו'+n[n.length-1]}
function whoL(u){var ks=selKids(u);return ks.length===1?'ל'+esc(first(ks[0].name)):'לילדים'}
function whoOf(u){var ks=selKids(u);return ks.length===1?'של '+esc(first(ks[0].name)):'של הילדים'}
/* a ride is relevant to the selected child when it is in one of their classes (or carries them). Shown unfiltered when all children are selected. */
function rideOfSel(r,u){var ks=myKids(u),sel=selKids(u);if(ks.length<2||sel.length===ks.length)return true;var k=sel[0];return k.acts.indexOf(r.act)>=0||r.dchild===k.id}
function kidChips(u){
 var ks=myKids(u);if(ks.length<2)return '';
 var sel=selKids(u),all=sel.length===ks.length;
 return '<div class="kidf" role="group" aria-label="סינון לפי ילד">'+
  '<button type="button" class="kf" aria-pressed="'+all+'"'+da('kidSel',{v:'all'})+'>'+(all?ic('check',16):'')+'כל הילדים</button>'+
  ks.map(function(k){var on=!all&&sel[0].id===k.id;return '<button type="button" class="kf" aria-pressed="'+on+'"'+da('kidSel',{v:k.id})+'>'+(on?ic('check',16):'')+esc(first(k.name))+'</button>'}).join('')+'</div>';
}
function first(n){return String(n).split(' ')[0]}
function act(k){return D.acts[k]}
function ini(n){var p=String(n).trim().split(/\s+/);return (p[0]?p[0][0]:'')+(p[1]?p[1][0]:'')}
var DIR={to:{k:'out',n:'הלוך',long:'אל החוג',ic:'out'},from:{k:'back',n:'חזור',long:'הביתה',ic:'back'}};
function dirName(d){return DIR[d].n}
function toast(t){
 var el=document.getElementById('toast');
 if(!el){el=document.createElement('div');el.id='toast';el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}
 el.textContent=t;el.style.display='';
 clearTimeout(toast.t);toast.t=setTimeout(function(){el.style.display='none'},3200);
}
function go(v){S.view=v;S.modal=null;S.errs={};render()}

/* ================= SafeRide components ================= */
function Ridi(size,look){
 var dx=look==='left'?-2:look==='right'?2:0;
 return '<svg width="'+size+'" height="'+size+'" viewBox="4 9 56 56" aria-hidden="true">'+
  '<path d="M10 40c0-12 9-24 22-24s22 12 22 24v6a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="var(--ridi)"/>'+
  '<circle cx="32" cy="34" r="10" fill="#fff"/><circle cx="'+(33+dx)+'" cy="35" r="5.5" fill="#1E2340"/><circle cx="'+(35+dx)+'" cy="33" r="1.8" fill="#fff"/>'+
  '<circle cx="19" cy="50" r="5" fill="#1E2340"/><circle cx="45" cy="50" r="5" fill="#1E2340"/><circle cx="19" cy="50" r="2" fill="#E3E7F2"/><circle cx="45" cy="50" r="2" fill="#E3E7F2"/></svg>';
}
function chip(kindName,icon,text,lg){return '<span class="chip '+kindName+(lg?' lg':'')+'">'+(icon?ic(icon):'')+esc(text)+'</span>'}
var ST={approved:['ok','check','מאושר'],placed:['ok','check','משובץ'],pending:['wait','clock','ממתינה'],missing:['none','minus','חסר'],unplaced:['none','minus','לא משובץ'],rejected:['no','x','נדחתה'],verified:['verified','shield','מאומת על ידי החוג']};
function StatusChip(s,text,lg){var x=ST[s];return chip(x[0],x[1],text||x[2],lg)}
function DirChip(d,long){var x=DIR[d];return '<span class="chip '+x.k+'">'+ic(x.ic)+x.n+(long?' · '+x.long:'')+'</span>'}
function Avatar(name,tint,size,label){
 size=size||40;
 return '<span class="av '+tint+'" style="width:'+size+'px;height:'+size+'px;font-size:'+Math.round(size*.38)+'px"'+(label?' role="img" aria-label="'+esc(label)+'"':' aria-hidden="true"')+'>'+esc(ini(name))+'</span>';
}
function SeatMeter(occ,total){
 var b='',free=total-occ;for(var i=0;i<total;i++)b+='<i class="'+(i<occ?'on':'')+'"></i>';
 var t=free<1?'מלאה':occ+' מתוך '+total+' תפוסים · '+(free===1?'מקום פנוי אחד':free+' פנויים');
 return '<div class="meter"><span class="bars" aria-hidden="true">'+b+'</span><span class="cap mut">'+t+'</span></div>';
}
function da(a,d){var s=' data-a="'+a+'"';if(d)for(var k in d)s+=' data-'+k+'="'+esc(d[k])+'"';return s}
function Btn(label,o){
 o=o||{};
 var c='btn '+(o.v||'primary')+(o.sm?' sm':'')+(o.inline?'':' block');
 return '<button type="button" class="'+c+'"'+(o.a?da(o.a,o.d):'')+(o.dis?' disabled':'')+(o.aria?' aria-label="'+esc(o.aria)+'"':'')+'>'+(o.icon?ic(o.icon):'')+label+'</button>';
}
function Why(text){return '<p class="why">'+ic('sparkle',18)+'<span>'+text+'</span></p>'}
function Note(t,k,icon){return '<div class="nt '+(k||'info')+'">'+ic(icon||(k==='ok'?'check':k==='no'?'x':'sparkle'),18)+'<span>'+t+'</span></div>'}
function metaOf(r){return r.time+' · '+(r.free<1?'מלאה':r.free===1?'מקום פנוי אחד':r.free+' מקומות פנויים')}
function RideRow(r,o){
 o=o||{};var dir=o.dir||(r&&r.dir),x=DIR[dir];
 if(!r) return '<div class="rrow empty"><span class="av empty" style="width:40px;height:40px" aria-hidden="true">'+ic('minus',18)+'</span><div class="grow"><div class="bsm mut">אין עדיין הסעת '+x.n+' · אפשר לבקש רק כשיש את שני הכיוונים</div></div>'+DirChip(dir,o.long)+'</div>';
 var d=D.parents[r.driver],tag=o.btn?'button':'div',lg=!!o.long;
 return '<'+tag+(o.btn?' type="button" class="rrow '+x.k+(o.sel?' sel':'')+'"'+o.btn:' class="rrow '+x.k+'"')+'>'+Avatar(d.name,dir==='to'?'sky':'peach',40,d.name)+
  '<div class="meta grow"><span class="bs">'+esc(d.name)+'</span><span class="cap mut">'+(o.noSeats?r.time:metaOf(r))+'</span>'+((lg||o.sub)?'<div class="sub">'+(lg?DirChip(dir,true):'')+(o.sub||'')+'</div>':'')+(o.addr||'')+'</div>'+(lg?'':DirChip(dir))+'</'+tag+'>';
}
function ActivityCard(o){
 var a=act(o.act);
 return '<article class="card act"><div class="act-hd"><div class="actic">'+ic(a.icon||'ball',26)+'</div><div class="grow"><h3 class="t3">'+esc(a.full)+'</h3><div class="bsm mut">'+wd(o.date)+'</div></div>'+(o.chip||'')+'</div>'+AddrLine('כתובת החוג',a)+
  (o.why?Why(o.why):'')+'<div class="rows">'+o.rows.join('')+'</div>'+(o.extra||'')+(o.btn||'')+'</article>';
}
function Tabs(items,cur,key){
 return '<div class="tabs" role="tablist">'+items.map(function(t){return '<button type="button" role="tab" '+(t[0]===cur?'aria-current="page"':'')+(t[3]?' aria-label="'+esc(t[3])+'"':'')+da(key,{v:t[0]})+'>'+t[1]+(t[2]?'<span class="cnt">'+t[2]+'</span>':'')+'</button>'}).join('')+'</div>';
}
function Empty(icon,title,text,btn){
 return '<div class="card"><div class="empty-s"><div class="bigic">'+ic(icon)+'</div><h3 class="t4">'+title+'</h3>'+(text?'<p class="bsm mut">'+text+'</p>':'')+(btn||'')+'</div></div>';
}
var TINT={driver:'--tint-sky',parent:'--tint-aqua',child:'--tint-blush',admin:'--tint-lilac'};
var HINT=(function(){try{return localStorage.getItem('saferide-v1020-test-hint')!=='1'}catch(e){return true}})();
function RidiBtn(size,look){
 var d=size>72?84:68;
 return '<button type="button" class="ridi'+(HINT?' hint':'')+'" data-a="chat" aria-label="שיחה עם רידי" style="width:'+d+'px;height:'+d+'px">'+Ridi(d-24,look||'center')+'</button>';
}
/* small speech bubble that comes out of Ridi's circle. Always shown, on every screen with Ridi. */
function RidiSay(size){
 var d=size>72?84:68;
 return '<div class="ridi-say" data-a="chat" aria-hidden="true" style="left:calc(var(--space-4) + '+d+'px + 10px)"><b>אני רידי,</b><br>סוכן ה-AI החכם שלך</div>';
}
/* super user (?super=1): switch between Oded's three views from any screen */
var VIEWS=[['oded','הורה מסיע'],['admin','מנהל'],['ori','ילד']];
function superBar(){
 if(!SUPER||!VIEWS.some(function(v){return v[0]===S.role}))return '';
 return '<div class="superbar" role="group" aria-label="תצוגה של עודד, משתמש-על"><span>משתמש-על</span>'+VIEWS.map(function(v){return '<button type="button" aria-pressed="'+(S.role===v[0])+'"'+da('login',{k:v[0]})+'>'+v[1]+'</button>'}).join('')+'</div>';
}
/* who is logged in, for the header of every screen that is not the home screen (18.12.2026) */
function hdWho(){
 if(isAdmin())return SUPER?{kick:'מנהל החוג',name:'שלום, עודד'}:{kick:'',name:'מנהל החוג'};
 var u=me();if(!u)return {kick:'',name:''};
 var ks=selKids(u);return {kick:ks.length?'הורה של '+kidNames(ks):'הורה',name:'שלום, '+esc(first(u.name))};
}
function Screen(o){
 var size=o.mascot===undefined?72:o.mascot;
 /* the white info bubble is only for the child user; parents and the manager get Ridi's small intro bubble only */
 if(!o.bubble)o.bubble='צריכים עזרה? אפשר לשאול אותי.';
 /* the header always belongs to the user (the home screen greets them). Every screen shows its own title on the sheet, next to the content, with or without tabs under it */
 var who=o.home?{kick:o.kicker,name:o.title}:hdWho();
 var h='<div class="screen" data-role="'+o.role+'"><header class="hd '+o.role+' m'+size+' sayon'+'">'+
  '<div class="hd-top">'+(o.back?'<button type="button" class="circ" data-a="'+(o.back===true?'back':o.back)+'" aria-label="חזרה">'+ic('fwd',24)+'</button>':'<span class="sp"></span>')+
  '<button type="button" class="demo" data-a="demo">'+ic('sliders',16)+'מצב הדגמה</button>'+
  '<span class="acts">'+(o.actions||'<span class="sp"></span>')+'</span></div>'+
  (who.kick?'<div class="kick">'+who.kick+'</div>':'')+'<div class="t1">'+who.name+'</div>'+(o.chips||'')+superBar()+
  (o.bubble&&o.role==='child'?'<div class="bubble">'+o.bubble+'</div>':'')+
  RidiBtn(size,o.look)+RidiSay(size)+'</header>'+
  '<main class="sheet'+(o.nav?' hasnav':'')+' titled"><div class="pgttl"><h1 class="t2">'+(o.home?o.page:o.title)+'</h1>'+(o.sub?'<div class="bsm mut">'+o.sub+'</div>':'')+'</div><div class="stack">'+o.body+'</div></main>';
 if(o.nav) h+=BottomNav(o.nav);
 return h+'</div>';
}
function BottomNav(cur){
 if(isAdmin())return AdminNav(cur);
 var items=[['home','בית','home'],['rides','ניהול הסעות','car']];
 return '<nav class="nav" aria-label="ניווט ראשי"><div class="in">'+items.map(function(t){return '<button type="button" class="nav-i" '+(cur===t[0]?'aria-current="page"':'')+da('tab',{v:t[0]})+'>'+ic(t[2])+t[1]+'</button>'}).join('')+notifNav(cur)+'</div>'+
  '<button type="button" class="fab" data-a="plus" aria-label="הוספה: פתיחת הסעה או כתיבת הודעה" aria-haspopup="dialog">'+ic('plus')+'</button></nav>';
}
/* notifications: last item of the bottom nav (left edge in RTL). Profile: round button at the top-left of the header. */
function notifNav(cur){var n=notifsFor(me()).length;return '<button type="button" class="nav-i"'+(cur==='notifs'?' aria-current="page"':'')+' data-a="notifs" aria-label="התראות'+(n?', '+n+' חדשות':'')+'">'+ic('bell')+'התראות'+(n?'<span class="badge">'+n+'</span>':'')+'</button>'}
function profBtn(){return '<button type="button" class="circ"'+da('tab',{v:'profile'})+' aria-label="פרופיל">'+ic('user',22)+'</button>'}

/* ================= domain logic ================= */
function approvedKids(r){
 var out=[];if(r.dchild)out.push(r.dchild);
 D.reqs.forEach(function(q){
  if(q.out===r.id&&q.so==='approved'&&q.parent!==r.driver&&out.indexOf(q.child)<0)out.push(q.child);
  if(q.back===r.id&&q.sb==='approved'&&q.parent!==r.driver&&out.indexOf(q.child)<0)out.push(q.child);
 });
 return out;
}
function reqState(q){
 if(q.so==='rejected'||q.sb==='rejected')return 'rejected';
 if(q.so==='approved'&&q.sb==='approved')return 'settled';
 return 'pending';
}
function activeReq(kid,a){return D.reqs.filter(function(q){return q.child===kid&&q.act===a&&reqState(q)!=='rejected'})[0]||null}
function lastReq(kid,a){var l=D.reqs.filter(function(q){return q.child===kid&&q.act===a});return l[l.length-1]||null}
function windowState(r){
 var n=now(),start=rdt(r),end=new Date(r.date+'T00:00');end.setDate(end.getDate()+1);
 if(n<start)return 'early';if(n>=end)return 'late';return 'open';
}
function rstat(r){
 if(r.status==='cancelled')return 'cancelled';if(r.status==='completed')return 'completed';
 var w=windowState(r);if(w==='open')return 'progress';if(w==='late')return 'stale';
 return r.free<1?'full':'open';
}
function rideChip(r,lg){
 var m={cancelled:['no','x','בוטלה'],completed:['ok','check','ההסעה הסתיימה'],progress:['ok','check','בדרך'],stale:['wait','clock','ממתינה לדיווח סיום'],full:['none','minus','מלאה'],open:['ok','check','פתוחה']}[rstat(r)];
 return chip(m[0],m[1],m[2],lg);
}
function arrInfo(r,kid){
 var a=r.arr[kid];if(!a||(!a.child_at&&!a.guardian_at))return null;
 var ts=[];if(a.child_at)ts.push(['child',a.child_at]);if(a.guardian_at)ts.push(['guardian',a.guardian_at]);
 ts.sort(function(x,y){return x[1]<y[1]?-1:1});
 return {who:ts[0][0],at:new Date(ts[0][1])};
}
function arrChip(r,kid){
 var a=arrInfo(r,kid);
 if(!a)return chip('wait','clock','הגעה טרם אושרה');
 return chip('ok','check',a.who==='child'?'הגעה אושרה על ידי הילד':'הגעה אושרה על ידי ההורה');
}
function claim(r){if(r.status!=='open'||r.free<1)return false;r.free--;if(r.free===0)r.status='full';return true}
function release(r){if(r.status==='cancelled'||r.status==='completed')return;r.free=Math.min(r.total,r.free+1);if(r.status==='full'&&r.free>0)r.status='open'}
function closePair(q,why){
 [['out','so'],['back','sb']].forEach(function(p){
  var r=ride(q[p[0]]);
  if(q[p[1]]==='approved'&&q.parent!==r.driver)release(r);
  q[p[1]]='rejected';
 });
 q.end=why;
}
function decide(qid,dir,ok){
 var q=D.reqs.filter(function(x){return x.id===qid})[0],r=ride(dir==='out'?q.out:q.back),key=dir==='out'?'so':'sb';
 if(q[key]!=='pending'||reqState(q)==='rejected'){toast('הבקשה כבר לא פתוחה.');return}
 if(!ok){closePair(q,(dir==='out'?'out':'back')+'_rejected');toast('הבקשה נדחתה. האישור בכיוון השני בוטל והמקום שוחרר.');return}
 if(!claim(r)){toast('המקום האחרון כבר נתפס. הבקשה לא אושרה.');return}
 q[key]='approved';
 toast(reqState(q)==='settled'?'אושר. '+first(D.kids[q.child].name)+' מסודר בשני הכיוונים.':'אושר זמנית. הילד מסודר רק כששני הכיוונים מאושרים.');
}
function cancelRide(r){
 r.status='cancelled';
 D.reqs.forEach(function(q){
  if(reqState(q)==='rejected')return;
  if(q.out===r.id||q.back===r.id){
   var d=q.out===r.id?'out':'back',other=ride(d==='out'?q.back:q.out),ok=d==='out'?'sb':'so';
   if(q[ok]==='approved'&&q.parent!==other.driver)release(other);
   q.so='rejected';q.sb='rejected';q.end=d+'_cancelled';
  }
 });
}
function endText(q){
 var m={out_rejected:'מסיע ההלוך דחה את הכיוון שלו',back_rejected:'מסיע החזור דחה את הכיוון שלו',out_cancelled:'הסעת ההלוך בוטלה',back_cancelled:'הסעת החזור בוטלה'};
 return (m[q.end]||'הבקשה נדחתה')+'. האישור הזמני בכיוון השני בוטל והמקום שוחרר.';
}
function pendingFor(uid){
 var l=[];
 D.reqs.forEach(function(q){
  if(reqState(q)==='rejected')return;
  var o=ride(q.out),b=ride(q.back);
  /* a full ride keeps its pending requests: the driver can still reject them, or approve once a seat frees up */
  if(q.so==='pending'&&o.driver===uid&&(o.status==='open'||o.status==='full'))l.push({q:q,dir:'out',r:o});
  if(q.sb==='pending'&&b.driver===uid&&(b.status==='open'||b.status==='full'))l.push({q:q,dir:'back',r:b});
 });
 return l;
}
function eligible(r,u){return r.status==='open'&&r.free>0&&rdt(r)>=now()&&r.driver!==u.id}
function annFor(u){var ks=selKids(u);return D.ann.filter(function(a){return a.status==='sent'&&(a.aud==='all'||ks.some(function(k){return k.acts.indexOf(a.aud)>=0}))})}
function kidRides(kid){return D.rides.filter(function(r){return r.status!=='cancelled'&&approvedKids(r).indexOf(kid)>=0}).sort(function(a,b){return rdt(a)-rdt(b)})}
function notifsFor(u){
 var out=[];if(!u||isAdmin()||isKid())return out;
 annFor(u).forEach(function(a){out.push({t:'ann',a:a})});
 selKids(u).forEach(function(k){kidRides(k.id).forEach(function(r){if(r.status==='completed')out.push({t:'done',r:r,k:k})})});
 return out;
}
/* a parent who is allowed to drive must be linked to a child (data rule, 9.12.2026) */
function kidsOf(pid){return Object.keys(D.kids).filter(function(k){return D.kids[k].parent===pid})}
function syncChild(pid){var p=D.parents[pid];if(!p)return;var ks=Object.keys(D.kids).filter(function(k){return D.kids[k].parent===pid});p.child=ks[0]||null}
/* the plan of a kid: one slot per activity+date, each with an out and a back side */
function plan(kid){
 var m={};
 function slot(a,d){var k=a+'|'+d;return m[k]||(m[k]={act:a,date:d,to:null,from:null,q:null})}
 D.reqs.forEach(function(q){
  if(q.child!==kid.id||reqState(q)==='rejected')return;
  var o=ride(q.out),b=ride(q.back),s=slot(q.act,o.date);
  s.q=q;s.to={r:o,state:q.so==='approved'?'ok':'wait'};s.from={r:b,state:q.sb==='approved'?'ok':'wait'};
 });
 D.rides.forEach(function(r){
  if(r.dchild===kid.id&&r.status!=='cancelled'){var s=slot(r.act,r.date);if(!s[r.dir])s[r.dir]={r:r,state:'ok'}}
 });
 return Object.keys(m).map(function(k){return m[k]}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0});
}
function dirOpts(u,kid,actId,date,dir){
 var c=D.rides.filter(function(x){return x.act===actId&&x.date===date&&x.dir===dir&&x.status==='open'&&rdt(x)>=now()});
 var cands=c.filter(function(x){return x.free>0&&x.driver!==u.id}).sort(function(a,b){return (a.area===kid.area?0:1)-(b.area===kid.area?0:1)||(a.time<b.time?-1:1)});
 return {locked:c.filter(function(x){return x.driver===u.id&&x.dchild===kid.id})[0]||null,cands:cands};
}
function matches(u,kid){
 var seen={},out=[];
 if(!kid)return out;
 D.rides.forEach(function(r){
  if(r.status!=='open'||rdt(r)<now()||kid.acts.indexOf(r.act)<0||activeReq(kid.id,r.act))return;
  var k=r.act+'|'+r.date;if(seen[k])return;seen[k]=1;
  var o=dirOpts(u,kid,r.act,r.date,'to'),b=dirOpts(u,kid,r.act,r.date,'from');
  if(o.locked&&b.locked)return;
  if(!o.locked&&!o.cands.length&&!b.locked&&!b.cands.length)return;
  out.push({act:r.act,date:r.date,to:o,from:b});
 });
 return out.sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0});
}
function sideRide(s){return s.locked||s.cands[0]||null}
function areaIn(a){return 'ב'+a}
function addrOf(x){return x?((x.addr||'')+(x.addr&&x.city?', ':'')+(x.city||'')):''}
function AddrLine(label,x){var t=typeof x==='string'?x:addrOf(x);return t?'<div class="cap mut addr">'+ic('pin',14)+'<span>'+esc(label+': '+t)+'</span></div>':''}
function PhoneLine(label,num){return num?'<div class="cap mut addr">'+ic('phone',14)+'<span>'+esc(label)+': <bdi dir="ltr">'+esc(num)+'</bdi></span></div>':''}
function drvAddr(r,ok){var u=me();return ok&&kind()==='parent'&&r&&u&&r.driver!==u.id?PhoneLine('טלפון המסיע',D.parents[r.driver].phone)+AddrLine('כתובת המסיע',D.parents[r.driver]):''}
function whyMatch(m){
 var o=sideRide(m.to),b=sideRide(m.from);
 if(o&&b){
  if(o.driver===b.driver)return 'אותו חוג ואותו יום, ואותו מסיע לוקח ומחזיר.';
  if(o.area===b.area)return 'אותו חוג ואותו יום, ושני המסיעים אוספים '+areaIn(o.area)+'.';
  return 'אותו חוג ואותו יום. ההלוך '+areaIn(o.area)+' והחזור '+areaIn(b.area)+'.';
 }
 if(o)return 'יש הסעת הלוך, אבל עדיין אין הסעת חזור.';
 return 'יש הסעת חזור, אבל עדיין אין הסעת הלוך.';
}
/* ================= fake AI (rule based) ================= */
function parseText(t){
 var o={act:null,dir:null,date:null,time:null,area:null,seats:null};
 Object.keys(D.acts).forEach(function(k){if(t.indexOf(D.acts[k].name)>=0)o.act=k});
 if(/מהחוג|חזרה|הביתה|חזור|מחזיר/.test(t))o.dir='from';else if(/אל החוג|לחוג|הלוך|אל /.test(t))o.dir='to';
 var tm=t.match(/(\d{1,2}):(\d{2})/);if(tm)o.time=String(tm[1]).padStart(2,'0')+':'+tm[2];
 var base=now(),d=new Date(base);d.setHours(12,0,0,0);
 var dm=t.match(/(?:יום\s|ב)(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)(?!\s*(?:מקומות|מושבים))/);
 if(dm){var idx=DAYS.indexOf(dm[1]);while(d.getDay()!==idx)d.setDate(d.getDate()+1);o.date=dstr(d)}
 else if(/מחר/.test(t)){d.setDate(d.getDate()+1);o.date=dstr(d)}
 AREAS.forEach(function(a){if(t.indexOf(a)>=0)o.area=a});
 var words={'אחד':1,'שניים':2,'שני':2,'שלושה':3,'שלוש':3,'ארבעה':4,'ארבע':4,'חמישה':5,'חמש':5,'שישה':6,'שבעה':7,'שמונה':8};
 var sm=t.match(/(\d+)\s*(?:מקומות|מושבים|מושב|מקום)/);
 if(sm)o.seats=+sm[1];
 else{var wm=t.match(/(אחד|שניים|שני|שלושה|שלוש|ארבעה|ארבע|חמישה|חמש|שישה|שבעה|שמונה)\s*(?:מקומות|מושבים)/);if(wm)o.seats=words[wm[1]];else if(/מקום אחד|מושב אחד/.test(t))o.seats=1}
 return o;
}
/* ================= welcome ================= */
function viewWelcome(){
 return '<div class="screen"><div class="welcome"><div>'+Ridi(96,'center')+'</div><div class="word">Safe<span>Ride</span></div>'+
  '<p class="bsm mut" style="text-align:center">הסעות משותפות לחוגים, בין הורים שמכירים.</p>'+
  '<div class="who">'+roleList().map(function(r){return '<button type="button" class="role-card"'+da('login',{k:r.k})+'>'+Avatar(r.name,r.tint,48,r.name)+'<div class="grow"><div class="bs">'+r.name+'</div><div class="cap mut">'+r.sub+'</div></div>'+ic('chevron')+'</button>'}).join('')+'</div>'+
  '<p class="cap mut" style="text-align:center">גרסת הדגמה. כל הנתונים הם דמה ונשמרים רק במכשיר הזה.</p></div></div>';
}
/* ================= shared cards ================= */
/* who the alert is about: one class, or all of them */
function annSrc(a){var c=D.acts[a.aud];return a.aud==='all'?'לכלל החוגים':c?c.full:'הודעה מהחוג'}
function annCard(a){
 return '<div class="card note"><div class="act-hd"><div class="actic" style="background:var(--wait-bg);color:var(--wait-fg)">'+ic('mega',24)+'</div><div class="grow"><h3 class="t4">'+esc(a.title)+'</h3><div class="cap mut">'+esc(annSrc(a))+' · '+esc(a.when)+'</div></div></div><p class="bsm">'+esc(a.body)+'</p></div>';
}
function sideSub(x){
 var s=x.state==='ok'?StatusChip('approved'):StatusChip('pending'),st=rstat(x.r);
 if(st==='completed'||st==='cancelled'||st==='progress'||st==='stale')s+=rideChip(x.r);
 return s;
}
function planRows(s){
 return ['to','from'].map(function(dir){return s[dir]?RideRow(s[dir].r,{sub:sideSub(s[dir])}):RideRow(null,{dir:dir})});
}
function guardCard(r,kid){
 var a=arrInfo(r,kid.id),n=esc(first(kid.name));
 if(a)return '<div class="card verified"><div class="act-hd"><div class="actic" style="background:var(--ok-bg);color:var(--ok-fg)">'+ic('shield',24)+'</div><div class="grow"><h3 class="t4">'+n+' הגיע בבטחה</h3><div class="cap mut">'+DIR[r.dir].n+' · '+esc(act(r.act).full)+' · אושר '+(a.who==='child'?'על ידי הילד':'על ידי ההורה')+' ב-'+hhmm(a.at)+'</div></div></div></div>';
 return '<div class="card"><div class="act-hd"><div class="actic">'+ic('flag',24)+'</div><div class="grow"><h3 class="t4">האם '+n+' הגיע ליעד?</h3><div class="cap mut">'+DIR[r.dir].n+' · '+esc(act(r.act).full)+' · '+r.time+'</div></div></div>'+Btn('הגענו בבטחה',{v:'success',icon:'shield',a:'guardArrive',d:{id:r.id,kid:kid.id}})+'</div>';
}
function dayAdd(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);return x}
/* the week runs Sunday to Saturday; "this week" ends on the coming Saturday */
function weekEnd(){var n=now();return dstr(dayAdd(n,6-n.getDay()))}
function dayDiff(a,b){return Math.round((new Date(a+'T12:00')-new Date(b+'T12:00'))/86400000)}
/* one slot per activity+date: class occurrences, requests and own rides of the kid, and open rides to join */
function homeSlots(u,k){
 var today=dstr(now()),end=dstr(dayAdd(now(),7*S.futWeeks)),m={};
 function slot(a,d){var key=k.id+'|'+a+'|'+d;return m[key]||(m[key]={key:key,kid:k.id,act:a,date:d,q:null,own:{to:null,from:null},m:null})}
 for(var i=0;;i++){
  var dt=dayAdd(now(),i),ds=dstr(dt);if(ds>end)break;
  k.acts.forEach(function(a){if(D.acts[a]&&D.acts[a].days.indexOf(DAYS[dt.getDay()])>=0)slot(a,ds)});
 }
 D.reqs.forEach(function(q){
  if(q.child!==k.id)return;
  var o=ride(q.out);if(!o||o.date<today)return;
  var s=slot(q.act,o.date);
  if(!s.q||reqState(q)!=='rejected'||reqState(s.q)==='rejected')s.q=q;
 });
 D.rides.forEach(function(r){
  if(r.dchild!==k.id||r.status==='cancelled'||r.date<today)return;
  var s=slot(r.act,r.date);if(!s.own[r.dir])s.own[r.dir]=r;
 });
 matches(u,k).forEach(function(x){slot(x.act,x.date).m=x});
 return Object.keys(m).map(function(key){
  var s=m[key];
  s.state=s.q?reqState(s.q):(s.own.to&&s.own.from)?'settled':(s.m||s.own.to||s.own.from)?'join':'empty';
  return s;
 }).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:(act(a.act).start<act(b.act).start?-1:1)});
}
function kidSlots(u){
 var l=[];selKids(u).forEach(function(k){l=l.concat(homeSlots(u,k))});
 return l.sort(function(a,b){var x=act(a.act).start,y=act(b.act).start;return a.date<b.date?-1:a.date>b.date?1:x<y?-1:x>y?1:kidsOf(u).indexOf(a.kid)-kidsOf(u).indexOf(b.kid)});
}
function togLabel(name,date,open){return name+', '+date+', '+(open?'פתוח. לחצו לקיפול.':'מקופל. לחצו לפתיחה.')}
/* home card: header is the fold button, the rest folds away */
function HomeCard(s,k,defOpen){
 k=D.kids[s.kid]||k;
 var a=act(s.act),id='c-'+s.kid+'-'+s.act+'-'+s.date,dt=wd(s.date),multi=myKids(me()).length>1,sub=dt+(multi?' · '+esc(first(k.name)):'');
 if(s.state==='empty'){
  return '<article class="card act" data-card="'+esc(s.key)+'"><div class="act-hd"><div class="actic">'+ic(a.icon||'ball',26)+'</div><div class="grow"><h3 class="t3">'+esc(a.full)+'</h3><div class="bsm mut">'+sub+'</div></div></div>'+
   '<p class="bsm mut">אין עדיין הסעות. כשתיפתח הסעה היא תופיע כאן.</p>'+
   '<div class="btns">'+Btn('פתיחת הסעה',{icon:'car',a:'openRideFor',d:{act:s.act,date:s.date,kid:s.kid}})+Btn('להצטרף להסעה',{v:'secondary',a:'openJoin',d:{act:s.act,date:s.date,kid:s.kid}})+'</div></article>';
 }
 var rows,why='',extra='',btn='',chipH='',sum='',st=s.state,q=s.q,kn=esc(first(k.name));
 if(q){
  var o=ride(q.out),b=ride(q.back),sc=function(v){return StatusChip(v==='approved'?'approved':v==='rejected'?'rejected':'pending')};
  rows=[RideRow(o,{sub:sc(q.so),addr:drvAddr(o,q.so==='approved')}),RideRow(b,{sub:sc(q.sb),addr:drvAddr(b,q.sb==='approved')})];
  chipH=StatusChip(st==='settled'?'approved':st,null,true);
  if(st==='settled'){extra=Note(kn+' מסודר בשני הכיוונים.','ok');sum='הלוך: '+esc(D.parents[o.driver].name)+' · חזור: '+esc(D.parents[b.driver].name)}
  else if(st==='pending'){extra=Note('אישור בכיוון אחד הוא זמני. הילד מסודר רק כששני הכיוונים מאושרים.','info');sum='הבקשה ממתינה לאישור'}
  else{extra=Note(endText(q),'no');sum='הבקשה נדחתה';btn=Btn('שליחת בקשה חדשה',{v:'secondary',a:'newReq',d:{act:s.act,date:s.date,kid:s.kid}})}
 }else if(st==='settled'){
  rows=[RideRow(s.own.to,{addr:drvAddr(s.own.to,true)}),RideRow(s.own.from,{addr:drvAddr(s.own.from,true)})];chipH=StatusChip('approved',null,true);
  extra=Note(kn+' מסודר בשני הכיוונים.','ok');sum='הלוך: '+esc(D.parents[s.own.to.driver].name)+' · חזור: '+esc(D.parents[s.own.from.driver].name);
 }else{
  var mm=s.m||{act:s.act,date:s.date,to:{locked:s.own.to,cands:[]},from:{locked:s.own.from,cands:[]}};
  var o2=sideRide(mm.to),b2=sideRide(mm.from),both=!!(o2&&b2);
  var lk=function(x){return x.locked?chip('ok','check','הילד כבר בהסעה שלך'):''};
  var more=function(x,dir){return x.cands.length>(x.locked?0:1)?'<p class="cap mut">יש עוד '+(x.cands.length-(x.locked?0:1))+' אפשרויות ב'+DIR[dir].n+'. הבחירה במסך הבא.</p>':''};
  rows=[RideRow(o2,{dir:'to',sub:lk(mm.to)}),RideRow(b2,{dir:'from',sub:lk(mm.from)})];
  why=whyMatch(mm);extra=more(mm.to,'to')+more(mm.from,'from');
  btn=both?Btn('בקשת הצטרפות · הלוך + חזור',{a:'openJoin',d:{act:s.act,date:s.date,kid:s.kid}}):Btn(!o2?'ממתינים להסעת הלוך':'ממתינים להסעת חזור',{dis:true});
  sum=both?'יש הסעות להצטרפות':o2?'יש הסעת הלוך בלבד':'יש הסעת חזור בלבד';
 }
 var open=S.cards.hasOwnProperty(s.key)?S.cards[s.key]:defOpen;
 return '<article class="card act" data-card="'+esc(s.key)+'">'+
  '<button type="button" class="act-hd tog" aria-expanded="'+open+'" aria-controls="'+id+'" aria-label="'+esc(togLabel(a.full,sub.replace(/&[a-z]+;/g,''),open))+'"'+da('toggleCard',{key:s.key,name:a.full,date:dt})+'>'+
  '<div class="actic">'+ic(a.icon||'ball',26)+'</div><div class="grow"><h3 class="t3">'+esc(a.full)+'</h3><div class="bsm mut">'+sub+'</div><div class="bsm mut sum">'+sum+'</div></div>'+chipH+'<span class="chev">'+ic('down',22)+'</span></button>'+
  '<div class="cwrap'+(open?'':' closed')+'" id="'+id+'"><div class="cin"><div class="cbd">'+AddrLine('כתובת החוג',a)+(why?Why(why):'')+'<div class="rows">'+rows.join('')+'</div>'+extra+btn+'</div></div></div></article>';
}
function weekTitle(date,wEnd){
 var wk=Math.ceil(dayDiff(date,wEnd)/7),st=fd(dstr(dayAdd(new Date(wEnd+'T12:00'),7*(wk-1)+1))),en=fd(dstr(dayAdd(new Date(wEnd+'T12:00'),7*wk))),rg=st+' עד '+en;
 return {wk:wk,t:wk===1?'שבוע הבא':wk===2?'בעוד שבועיים':rg,r:wk<=2?rg:''};
}
/* ================= parent: home ================= */
function viewHome(){
 /* home shows every class of the child in both tabs, whether or not a ride is arranged. "ניהול הסעות" > "להצטרף להסעה" lists only the classes that still need a join request. */
 var u=me(),ks=selKids(u),k=ks[0]||null,wEnd=weekEnd(),all=kidSlots(u),wk=all.filter(function(s){return s.date<=wEnd}),fu=all.filter(function(s){return s.date>wEnd}),t=S.homeTab==='future'?'future':'week',body='';
 var pend=all.filter(function(s){return s.state==='pending'}).length,hasPlan=all.some(function(s){return s.state==='settled'||s.state==='pending'});
 var jw=wk.filter(function(s){return s.state==='join'}).length,jf=fu.filter(function(s){return s.state==='join'}).length,jt=jw+jf;
 var bub=pend?'יש בקשה שממתינה לאישור המסיעים.':jt&&k?'מצאתי הסעות שמתאימות '+whoL(u)+'.':hasPlan&&k?'ההסעות '+whoOf(u)+' מסודרות.':'אין עדיין הסעות. כשתיפתח הסעה שמתאימה, היא תופיע כאן.';
 body+=Tabs([['week','השבוע',jw||'',jw?'השבוע, '+jw+(jw===1?' הסעה להצטרפות':' הסעות להצטרפות'):''],['future','חוגים עתידיים',jf||'',jf?'חוגים עתידיים, '+jf+(jf===1?' הסעה להצטרפות':' הסעות להצטרפות'):'']],t,'homeTab');
 if(!k)body+=Note('אין ילד משויך לחשבון. מנהל החוג משייך ילדים להורים.','info','info');
 else if(t==='week')body+=weekBody(u,ks,wk);
 else body+=futureBody(k,fu,wEnd,true);
 return Screen({role:'parent',kicker:k?'הורה של '+kidNames(ks):'הורה',title:'שלום, '+esc(first(u.name)),chips:kidChips(u),bubble:bub,mascot:72,look:'right',actions:profBtn(),nav:'home',home:true,page:'בית',body:body});
}
function weekBody(u,ks,wk){
 var h='',k=ks[0];
 ks.forEach(function(kd){kidRides(kd.id).forEach(function(r){if(windowState(r)==='open'&&r.status!=='cancelled')h+=guardCard(r,kd)})});
 var an=annFor(u)[0];if(an)h+=annCard(an);
 wk.forEach(function(s){h+=HomeCard(s,k,true)});
 if(!wk.length)h+=Empty('cal','אין חוגים השבוע','',Btn('לחוגים עתידיים',{v:'secondary',a:'homeTab',d:{v:'future'},inline:true}));
 return h;
}
function isJoinSlot(s){return s.state==='join'||s.state==='empty'}
/* cards grouped by week, with the load-more button (home future tab and the join tab) */
function futureBody(k,fu,wEnd,emptyMsg){
 var h='',last=0;
 if(emptyMsg&&!fu.length)h+=Empty('cal','אין חוגים עתידיים כרגע.','מנהל החוג מעדכן את לוח החוגים.');
 fu.forEach(function(s){
  var w=weekTitle(s.date,wEnd);
  if(w.wk!==last){last=w.wk;h+='<div class="sec-t wk"><h2 class="t4">'+w.t+'</h2>'+(w.r?'<span class="cap mut">'+w.r+'</span>':'')+'</div>'}
  h+=HomeCard(s,k,false);
 });
 return h+Btn('הצגת עוד 4 שבועות',{v:'secondary',a:'moreWeeks'});
}
/* "ניהול הסעות" > "להצטרף להסעה": class cards that still need a join request, this week first, then later weeks */
function joinBody(u,k){
 var wEnd=weekEnd(),l=kidSlots(u).filter(isJoinSlot),wk=l.filter(function(s){return s.date<=wEnd}),fu=l.filter(function(s){return s.date>wEnd}),h='';
 if(wk.length){h+='<div class="sec-t"><h2 class="t4">השבוע</h2></div>';wk.forEach(function(s){h+=HomeCard(s,k,true)})}
 if(!l.length)h+=Empty('cal','אין חוגים להצטרפות כרגע.','מנהל החוג מעדכן את לוח החוגים. כשתיפתח הסעה שמתאימה, היא תופיע כאן.');
 return h+futureBody(k,fu,wEnd,false);
}
/* "לוח הודעות שיתופי" (talk): newest message on top, WhatsApp-style bubbles with full name, time and text. Text only (always escaped, never HTML). */
var TALK_MAX=500;
var NAME_CLR=['--action-text','--back-fg','--ok-fg','--accent-text','--out-fg'];
function nameClr(id){var s=0;for(var i=0;i<id.length;i++)s+=id.charCodeAt(i);return 'var('+NAME_CLR[s%NAME_CLR.length]+')'}
/* class and child of the message, one line under the sender name; each part is left out when it is not known */
function talkCtx(m){
 var a=m.act&&act(m.act),k=m.kid&&D.kids[m.kid],parts=[];
 if(a)parts.push(a.full);
 if(k)parts.push('הילד: '+k.name);
 return parts.length?'<div class="bc">'+parts.map(esc).join(' · ')+'</div>':'';
}
/* classes the sender can write about: the classes of their child, or all classes for a parent without a child */
var ADMIN_U={id:'admin',name:'מנהל החוג'};
function talkUser(){return me()||(isAdmin()?ADMIN_U:null)}
function talkActs(u){var l=[];selKids(u).forEach(function(k){k.acts.forEach(function(a){if(D.acts[a]&&l.indexOf(a)<0)l.push(a)})});return l.length?l:Object.keys(D.acts)}
function talkBubble(m,u){
 var p=D.parents[m.from],own=!!u&&m.from===u.id,nm=p?p.name:m.from===ADMIN_U.id?ADMIN_U.name:'משתמש לא ידוע';
 return '<div class="bub '+(own?'own':'oth')+'"><div class="bn" style="color:'+nameClr(String(m.from))+'">'+esc(nm)+'</div>'+talkCtx(m)+'<div class="bt">'+esc(m.text)+'</div><div class="bm">'+hhmm(new Date(m.at))+'</div></div>';
}
/* a parent sees only messages that are relevant to them: from the classes their child is registered to, written by the class manager, or their own. The manager sees everything. */
function talkVisible(m,u){
 if(isAdmin())return true;
 if(!u)return false;
 if(m.from===ADMIN_U.id)return true;
 var ks=myKids(u),sel=selKids(u);
 if(m.from===u.id&&(!ks.length||sel.length===ks.length))return true;
 return !!m.act&&sel.some(function(k){return k.acts.indexOf(m.act)>=0});
}
function talkBody(u){
 var list=D.talk.filter(function(m){return talkVisible(m,u)}).sort(function(a,b){return b.n-a.n}),h='',acts=talkActs(u),sel=acts.indexOf(S.talkAct)>=0?S.talkAct:acts[0],k=kidIn(u,sel,S.kidSel);
 h+='<form class="card talkf" data-submit="talk"><div class="field"><label for="talkAct">'+ic('ball')+'חוג</label><select id="talkAct" class="in">'+acts.map(function(a){return '<option value="'+esc(a)+'"'+(a===sel?' selected':'')+'>'+esc(act(a).full)+'</option>'}).join('')+'</select></div>'+(k?'<p class="cap mut">הילד שיופיע בהודעה: '+esc(k.name)+'</p>':'')+'<div class="field"><label for="talkIn">הודעה לקבוצה</label><textarea id="talkIn" class="in" rows="2" maxlength="'+TALK_MAX+'" placeholder="כתבו הודעה (טקסט בלבד)">'+esc(S.talkDraft)+'</textarea></div>'+
  '<button type="submit" class="btn primary block">'+ic('send')+'שליחה</button></form>';
 h+='<h2 class="talk-sep">הודעות שנשלחו</h2>';
 h+='<div class="talk" aria-label="הודעות, החדשה ביותר למעלה">'+(list.length?list.map(function(m){return talkBubble(m,u)}).join(''):Empty('mega','עוד אין הודעות','תהיו הראשונים לכתוב.'))+'</div>';
 return h;
}
function sendTalk(){
 var u=talkUser(),i=document.getElementById('talkIn'),t=String(i?i.value:S.talkDraft).replace(/\r\n?/g,'\n').replace(/\n{3,}/g,'\n\n').trim().slice(0,TALK_MAX);
 if(!u)return;
 if(!t){toast('כתבו הודעה לפני השליחה.');return}
 var sa=document.getElementById('talkAct'),acts=talkActs(u),a=sa&&acts.indexOf(sa.value)>=0?sa.value:(acts.indexOf(S.talkAct)>=0?S.talkAct:acts[0]),k=kidIn(u,a,S.kidSel);
 D.seq++;var d=new Date(now().getTime()+(Date.now()-T0));D.talk.push({n:D.seq,from:u.id,at:dstr(d)+'T'+hhmm(d),act:a,kid:k?k.id:null,text:t});
 S.talkDraft='';S.notifTab='talk';render();
}
function viewAdmTalk(){
 return Screen({role:'admin',kicker:'מנהל החוג',title:'כתיבת הודעה',back:true,body:Note('ההודעה תופיע בלוח ההודעות השיתופי של ההורים, בשם מנהל החוג.','info')+talkBody(ADMIN_U)});
}
function viewNotifs(){
 var u=me(),l=notifsFor(u),t=S.notifTab==='talk'?'talk':'alerts',h=Tabs([['alerts','התראות',l.length||'',l.length?'התראות, '+l.length+' חדשות':''],['talk','לוח הודעות שיתופי']],t,'notifTab');
 if(t==='talk'){
  h+=talkBody(u);
  return Screen({role:'parent',kicker:'הודעות בין ההורים',title:'התראות',back:true,nav:'notifs',chips:kidChips(u),actions:profBtn(),body:h});
 }
 if(!l.length)h+=Empty('bell','אין התראות חדשות');
 l.forEach(function(n){
  if(n.t==='ann')h+=annCard(n.a);
  else{var r=n.r,k=n.k;h+='<div class="card"><div class="act-hd"><div class="actic" style="background:var(--ok-bg);color:var(--ok-fg)">'+ic('flag',24)+'</div><div class="grow"><h3 class="t4">ההסעה הסתיימה</h3><div class="cap mut">'+esc(act(r.act).full)+' · '+DIR[r.dir].n+(r.doneAt?' · '+hhmm(new Date(r.doneAt)):'')+'</div></div></div>'+arrChip(r,k.id)+'</div>'}
 });
 return Screen({role:'parent',kicker:'הודעות מהחוג ומההסעות',title:'התראות',back:true,nav:'notifs',chips:kidChips(u),actions:profBtn(),body:h});
}
/* ================= parent: join request ================= */
function startJoin(actId,date,kidId){
 var u=me(),kid=(kidId&&D.kids[kidId]&&u&&D.kids[kidId].parent===u.id)?D.kids[kidId]:kidOf(u);
 if(!kid){toast('אין ילד משויך לחשבון.');return}
 S.view={name:'join',j:{act:actId,date:date,kid:kid.id,out:null,back:null}};S.errs={};render();
}
function viewJoin(){
 var j=S.view.j,u=me(),kid=D.kids[j.kid],a=act(j.act),ready=true,h='';
 /* everything about this class lives in one white card */
 h+='<div class="act-hd"><div class="actic">'+ic(a.icon,26)+'</div><div class="grow"><h3 class="t3">'+esc(a.full)+'</h3><div class="bsm mut">'+wd(j.date)+'</div></div></div><div class="row g2">'+Avatar(kid.name,'blush',36,kid.name)+'<span class="bs">'+esc(kid.name)+'</span></div>'+AddrLine('כתובת החוג',a);
 ['to','from'].forEach(function(dir){
  var key=dir==='to'?'out':'back',st=dirOpts(u,kid,j.act,j.date,dir),dh='<div class="sec-t"><h2 class="t4">'+DirChip(dir,true)+'</h2></div>';
  if(st.locked){j[key]=st.locked.id;h+='<div class="rows">'+dh+RideRow(st.locked,{sub:chip('ok','check','הילד כבר בהסעה שלך')})+'</div>';return}
  if(!st.cands.length){ready=false;h+='<div class="rows">'+dh+RideRow(null,{dir:dir})+'</div>';return}
  if(!j[key]||!st.cands.some(function(x){return x.id===j[key]}))j[key]=st.cands.length===1?st.cands[0].id:null;
  if(!j[key])ready=false;
  st.cands.forEach(function(x){
   var sel=j[key]===x.id;
   dh+=RideRow(x,{btn:da('pick',{k:key,id:x.id})+' aria-pressed="'+sel+'"',sel:sel,sub:StatusChip('verified')+'<span class="cap mut">'+(dir==='to'?'איסוף':'הורדה')+' '+areaIn(x.area)+'</span>'+(sel?chip('ok','check','נבחרה'):'')});
  });
  h+='<div class="rows">'+dh+'</div>';
 });
 h+=Note('אישור בכיוון אחד הוא זמני. הילד מסודר רק כששני הכיוונים מאושרים, וכל מסיע מאשר את הכיוון שלו.','info','info');
 h+=ready?Btn('שליחת בקשה · הלוך + חזור',{icon:'send',a:'sendJoin'}):Btn('בחרו הסעת הלוך והסעת חזור',{dis:true});
 return Screen({role:'parent',title:'בקשת הצטרפות',bubble:wd(j.date)+' · '+esc(first(kid.name)),back:true,nav:'rides',actions:profBtn(),body:'<article class="card act">'+h+'</article>'});
}
function sendJoin(){
 var j=S.view.j,u=me(),o=ride(j.out),b=ride(j.back);
 if(!o||!b){toast('בחרו הסעה בכל כיוון.');return}
 if(activeReq(j.kid,j.act)){toast('כבר קיימת בקשה פעילה לילד בחוג הזה.');return}
 var po=o.driver===u.id&&o.dchild===j.kid,pb=b.driver===u.id&&b.dchild===j.kid;
 if(!po&&o.driver===u.id||!pb&&b.driver===u.id){toast('מסיע לא יכול לבקש הצטרפות להסעה שלו.');return}
 D.seq++;
 D.reqs.push({id:'q'+D.seq,parent:u.id,child:j.kid,act:j.act,out:j.out,back:j.back,so:po?'approved':'pending',sb:pb?'approved':'pending',end:null});
 var sd=ride(j.out).date;
 S.view=null;S.tab='home';S.homeTab=sd<=weekEnd()?'week':'future';S.cards[j.kid+'|'+j.act+'|'+sd]=true;S.flash=j.kid+'|'+j.act+'|'+sd;render();toast('הבקשה נשלחה. רידי לא שומר בלי אישור המסיעים.');
}
/* ================= driver: open a ride (FAB) ================= */
function drivers(){return Object.keys(D.parents).map(function(k){return D.parents[k]}).filter(function(p){return p.drive})}
function ownerOf(o){return isAdmin()?(D.parents[o.driver]||drivers()[0]):me()}
function initOpen(){var dr=isAdmin()?drivers()[0]:null,k=kidOf(dr||me());return {driver:dr?dr.id:'',act:k&&k.acts[0]||Object.keys(D.acts)[0],dir:'to',date:'',time:'',area:k?k.area:AREAS[0],seats:4,text:'',found:[],said:''}}
function openErrs(o){
 var kin=kidIn(ownerOf(o),o.act,o.kid||S.kidSel),e=[];
 if(!o.act)e.push('חסר: חוג');if(!o.dir)e.push('חסר: כיוון');if(!o.date)e.push('חסר: תאריך');if(!o.time)e.push('חסר: שעה');if(!o.area)e.push('חסר: אזור');
 if(kin&&o.seats<2)e.push('נדרשים לפחות שני מקומות ברכב כשהילד שלך נוסע.');
 if(o.date&&o.time&&new Date(o.date+'T'+o.time)<=now())e.push('מועד ההסעה כבר עבר.');
 return e;
}
var FOUND={act:'חוג',dir:'כיוון',date:'תאריך',time:'שעה',area:'אזור',seats:'מקומות'};
function foundVal(o,f){
 return f==='act'?act(o.act).full:f==='dir'?DirChip(o.dir,true):f==='date'?wd(o.date):f==='time'?o.time:f==='area'?o.area:o.seats;
}
function viewNewRide(){
 var o=S.open,u=ownerOf(o),adm=isAdmin(),kin=kidIn(u,o.act,o.kid||S.kidSel),e=openErrs(o),h='';
 if(!u.drive){
  h=Note('פתיחת הסעה זמינה להורים שמנהל החוג אישר להסיע. המנהל מאמת רישיון וביטוח לפני האישור.','no','shield')+Btn('חזרה',{v:'secondary',a:'back'});
  return Screen({role:'driver',kicker:'עוד לא מורשים להסיע',title:'פתיחת הסעה',back:true,nav:'rides',actions:profBtn(),body:h});
 }
 if(adm)h+='<div class="card"><div class="field"><label for="od">'+ic('car')+'המסיע <span class="req">*</span></label><select id="od" class="in" data-o="driver">'+drivers().map(function(p){return '<option value="'+p.id+'" '+(u.id===p.id?'selected':'')+'>'+esc(p.name)+'</option>'}).join('')+'</select></div><p class="cap mut">מנהל החוג פותח את ההסעה בשם המסיע שנבחר.</p></div>';
 h+='<div class="card"><div class="field"><label for="ft">'+ic('sparkle')+'ספרו לרידי על ההסעה</label><textarea id="ft" class="in" data-ot="1" placeholder="למשל: ביום שני ב-16:30 אל החוג בכדורסל, 3 מקומות">'+esc(o.text)+'</textarea></div>'+Btn('פענוח הטקסט',{v:'secondary',icon:'sparkle',a:'decode'})+'</div>';
 if(o.said)h+=Note(esc(o.said),'info','sparkle');
 if(o.found.length)h+='<div class="card"><h3 class="t4">מה רידי הבין</h3><div>'+o.found.map(function(f){return '<div class="kv"><span>'+FOUND[f]+'</span><span>'+foundVal(o,f)+'</span></div>'}).join('')+'</div></div>';
 h+='<div class="card">'+
  '<div class="field"><label for="o1">'+ic('ball')+'חוג <span class="req">*</span></label><select id="o1" class="in" data-o="act">'+Object.keys(D.acts).map(function(a){return '<option value="'+a+'" '+(o.act===a?'selected':'')+'>'+esc(act(a).full)+'</option>'}).join('')+'</select></div>'+
  '<div class="two"><div class="field"><label for="o2">'+ic('cal')+'תאריך <span class="req">*</span></label><input id="o2" type="date" class="in" data-o="date" value="'+esc(o.date)+'"></div><div class="field"><label for="o3">'+ic('clock')+'שעה <span class="req">*</span></label><input id="o3" type="time" class="in" data-o="time" value="'+esc(o.time)+'"></div></div>'+
  '<div class="field"><span class="lbl2">'+ic('car')+'כיוון <span class="req">*</span></span><div class="seg"><button type="button" aria-pressed="'+(o.dir==='to')+'" data-a="oDir" data-v="to">'+ic('out')+'הלוך · אל החוג</button><button type="button" class="o" aria-pressed="'+(o.dir==='from')+'" data-a="oDir" data-v="from">'+ic('back')+'חזור · הביתה</button></div></div>'+
  '<div class="field"><label for="o4">'+ic('pin')+(o.dir==='from'?'אזור הורדה':'אזור איסוף')+' <span class="req">*</span></label><select id="o4" class="in" data-o="area">'+AREAS.map(function(a){return '<option '+(o.area===a?'selected':'')+'>'+a+'</option>'}).join('')+'</select></div>'+
  '<div class="field"><span class="lbl2">'+ic('users')+'מקומות ברכב, כולל הילד שלי <span class="req">*</span></span><div class="stepper"><button type="button" data-a="seat" data-d="-1" aria-label="פחות מקומות">'+ic('minus')+'</button><b>'+o.seats+'</b><button type="button" data-a="seat" data-d="1" aria-label="יותר מקומות">'+ic('plus')+'</button></div></div></div>';
 if(kin)h+=Note(esc(first(kin.name))+' נוסע בהסעה הזו ונספר כתפוס. נשארים '+Math.max(0,o.seats-1)+' מקומות פנויים.','ok','user');
 h+=Note('רידי לא שומר בלי אישור שלך.','info');
 if(e.length)h+='<p class="why-dis">כדי להמשיך: '+e.map(function(x){return esc(x.replace('חסר: ','חסר '))}).join(' · ')+'</p>';
 h+=Btn('אישור ופתיחת ההסעה',{icon:'car',a:'saveRide',dis:!!e.length});
 return Screen({role:adm?'admin':'driver',kicker:adm?'מנהל החוג':'הורה מסיע',title:'פתיחת הסעה',bubble:esc(o.said||'כתבו בחופשיות או מלאו את הפרטים למטה.'),mascot:72,look:'right',back:true,nav:adm?'':'rides',actions:adm?'':profBtn(),body:h});
}
function createRide(f){
 var u=ownerOf(f),kin=kidIn(u,f.act,f.kid||S.kidSel);
 D.seq++;
 var r={id:'r'+D.seq,dir:f.dir,act:f.act,date:f.date,time:f.time,driver:u.id,area:f.area,total:f.seats,free:f.seats-(kin?1:0),dchild:kin?kin.id:null,status:(f.seats-(kin?1:0))>0?'open':'full',arr:{}};
 D.rides.push(r);return r;
}
/* ================= driver: my rides, requests, ride detail ================= */
function etaOf(r){var t=r.time.split(':'),d=new Date(2000,0,1,+t[0],+t[1]-(r.dir==='to'?15:0));return hhmm(d)}
/* a ride card holds everything about that ride: details, status and the join requests waiting for approval */
/* ride day: from midnight of the ride date until the end of that day, for a ride that is not cancelled or completed. The driver can start the ride (open the kids list) then. */
function rideDay(r){return (r.status==='open'||r.status==='full')&&windowState(r)!=='late'}
function dayReached(r){return now()>=new Date(r.date+'T00:00')}
function rideCard(r,pend){
 var a=act(r.act),rq=pend.filter(function(p){return p.r.id===r.id}),dt=wd(r.date)+' · '+r.time;
 return '<article class="card act" data-ride="'+r.id+'">'+
  '<button type="button" class="act-hd tog"'+da('rideDetail',{id:r.id})+' aria-label="'+esc(a.full+', '+dt+', '+DIR[r.dir].n+'. לפרטי ההסעה')+'"><div class="actic">'+ic(a.icon,26)+'</div><div class="grow"><h3 class="t3">'+esc(a.full)+'</h3><div class="bsm mut">'+dt+'</div></div>'+DirChip(r.dir)+'<span class="chev">'+ic('chevron',22)+'</span></button>'+
  SeatMeter(r.total-r.free,r.total)+'<div>'+rideChip(r)+'</div>'+
  (rideDay(r)?Btn(dayReached(r)?'התחלת הסעה':'אפשר להתחיל ביום ההסעה',{icon:'car',a:'rideDetail',d:{id:r.id},dis:!dayReached(r)}):'')+
  (rq.length?'<div class="rqs"><h4 class="t4">בקשות הצטרפות ('+rq.length+')</h4>'+rq.map(reqBlock).join('')+'</div>':'')+'</article>';
}
function reqBlock(p){
 var q=p.q,kid=D.kids[q.child],par=D.parents[q.parent],other=p.dir==='out'?'sb':'so',ov=q[other];
 return '<div class="rq"><div class="row g3">'+Avatar(kid.name,'blush',44,kid.name)+'<div class="grow"><div class="bs">'+esc(kid.name)+'</div><div class="cap mut">הורה: '+esc(par.name)+' · '+areaIn(kid.area)+'</div></div></div>'+
  '<div class="bsm mut">איסוף משוער '+etaOf(p.r)+'</div>'+
  '<div class="row g2 wrap"><span class="cap mut">הכיוון השני:</span>'+StatusChip(ov==='approved'?'approved':'pending')+'</div>'+
  (p.r.free<1?'<p class="cap mut">ההסעה מלאה, ולכן אי אפשר לאשר. אפשר לדחות, או להשאיר את הבקשה ממתינה למקום שיתפנה.</p>':'')+
  '<div class="btns">'+Btn('דחייה',{v:'danger',sm:true,icon:'x',a:'decide',d:{q:q.id,d:p.dir,ok:'0'}})+Btn('אישור',{sm:true,icon:'check',a:'decide',d:{q:q.id,d:p.dir,ok:'1'},dis:p.r.free<1})+'</div></div>';
}
function viewRides(){
 var u=me(),h='',role=u.drive?'driver':'parent';
 /* two tabs: "הסעות שלי" (rides I drive, one list) and "להצטרף להסעה" (class cards that still need a join request) */
 var k=kidOf(u),t=S.rideTab||(u.drive?'mine':'join'),slots=kidSlots(u),jn=slots.filter(function(s){return s.state==='join'}).length;
 var mine=D.rides.filter(function(r){return r.driver===u.id&&rideOfSel(r,u)}),pend=u.drive?pendingFor(u.id).filter(function(p){return rideOfSel(p.r,u)}):[];
 var up=mine.filter(function(r){return r.status!=='cancelled'&&r.status!=='completed'}).sort(function(a,b){return rdt(a)-rdt(b)});
 var pl=function(n){return n+(n===1?' בקשה ממתינה':' בקשות ממתינות')};
 h+=Tabs([['mine','הסעות שלי',pend.length||'',pend.length?'הסעות שלי, '+pl(pend.length):''],['join','להצטרף להסעה',jn||'',jn?'להצטרף להסעה, '+jn+(jn===1?' הסעה להצטרפות':' הסעות להצטרפות'):'']],t,'rideTab');
 if(t==='join'){
  h+=k?joinBody(u,k):Note('אין ילד משויך לחשבון. מנהל החוג משייך ילדים להורים.','info','info');
 }else if(!u.drive){
  h+=Empty('car','אין הסעות שאתם מסיעים','פתיחת הסעה זמינה להורים שמנהל החוג אישר להסיע.','<div class="btns">'+Btn('פתיחת הסעה',{icon:'car',a:'newRide'})+Btn('להצטרף להסעה',{v:'secondary',a:'rideTab',d:{v:'join'}})+'</div>');
 }else{
  /* this week = Sunday to Saturday, finished and cancelled rides included. Later = after this Saturday. Earlier weeks are in the profile history. */
  var wStart=dstr(dayAdd(now(),-now().getDay())),wEnd=weekEnd(),byTime=function(a,b){return rdt(a)-rdt(b)};
  var wk=mine.filter(function(r){return r.date>=wStart&&r.date<=wEnd}).sort(byTime),fu=mine.filter(function(r){return r.date>wEnd}).sort(byTime),last=0;
  if(wk.length){h+='<div class="sec-t"><h2 class="t4">השבוע</h2></div>'+wk.map(function(r){return rideCard(r,pend)}).join('')}
  fu.forEach(function(r){var w=weekTitle(r.date,wEnd);if(w.wk!==last){last=w.wk;h+='<div class="sec-t wk"><h2 class="t4">'+w.t+'</h2>'+(w.r?'<span class="cap mut">'+w.r+'</span>':'')+'</div>'}h+=rideCard(r,pend)});
  if(!wk.length&&!fu.length)h+=Empty('car','אין הסעות שאתם מסיעים','אפשר לפתוח הסעה חדשה בכפתור הפלוס.');
 }
 var bub=t==='join'?(k?(jn?'מצאתי הסעות שמתאימות '+whoL(u)+'.':'אין עדיין הסעות להצטרפות.'):'אין ילד משויך לחשבון.'):!u.drive?'כאן יופיעו הסעות שאתם מסיעים.':pend.length?'יש '+pend.length+(pend.length===1?' בקשה שממתינה':' בקשות שממתינות')+' לאישור שלך.':up.length?'יש לך '+up.length+(up.length===1?' הסעה קרובה.':' הסעות קרובות.'):'אין הסעות קרובות.';
 return Screen({role:role,kicker:u.drive?'הורה מסיע':'הורה',title:'ניהול הסעות',chips:kidChips(u),bubble:bub,nav:'rides',actions:profBtn(),body:h});
}
function viewDetail(){
 var r=ride(S.view.id),u=me(),kids=approvedKids(r),a=act(r.act),w=windowState(r),pend=pendingFor(u.id).filter(function(p){return p.r.id===r.id}).length,h='',fin='';
 h+='<div class="card"><div class="row wrap g2">'+rideChip(r,true)+DirChip(r.dir,true)+'</div>'+SeatMeter(r.total-r.free,r.total)+'<div class="bsm mut">'+ic('pin',16)+' '+(r.dir==='to'?'אזור איסוף':'אזור הורדה')+': '+esc(r.area)+'</div></div>';
 if(r.status==='completed')h+='<div class="card verified"><div class="act-hd"><div class="actic" style="background:var(--ok-bg);color:var(--ok-fg)">'+ic('flag',24)+'</div><div class="grow"><h3 class="t4">ההסעה הסתיימה</h3><div class="cap mut">דיווח הסיום נשמר ב-'+hhmm(new Date(r.doneAt))+'</div></div></div></div>';
 else if(r.status!=='cancelled'){
  var early=w==='early';
  fin='<div class="card"><h3 class="t4">סיימת את מסלול ההסעה?</h3>'+Btn(early?'אפשר לדווח סיום משעת ההסעה':'סיימתי את ההסעה',{icon:'flag',a:'askFinish',d:{id:r.id},dis:early})+'<p class="cap mut">הדיווח לא מאשר הגעה של ילדים. כל ילד מאושר בנפרד.</p></div>';
 }
 if(fin&&!rideDay(r))h+=fin;
 h+='<div class="card"><div class="sec-t"><h3 class="t4">אישורי הגעה ('+kids.length+')</h3>'+(kids.length&&kids.every(function(k){return arrInfo(r,k)})?chip('ok','check','כל האישורים התקבלו'):'')+'</div>';
 if(!kids.length)h+='<p class="bsm mut">עדיין אין ילדים מאושרים בהסעה.</p>';
 kids.forEach(function(id){var k=D.kids[id],pp=D.parents[k.parent];h+='<div class="rrow" style="background:var(--sheet)">'+Avatar(k.name,'blush',40,k.name)+'<div class="meta grow"><span class="bs">'+esc(k.name)+(r.dchild===id?' · הילד שלי':'')+'</span>'+AddrLine(r.dir==='to'?'כתובת איסוף':'כתובת הורדה',k)+(pp&&pp.id!==r.driver?PhoneLine('טלפון ההורה, '+pp.name,pp.phone):'')+'<div class="sub">'+arrChip(r,id)+'</div></div></div>'});
 h+='</div>';
 if(fin&&rideDay(r))h+=fin;
 if(pend)h+=Btn('בקשות ממתינות להסעה ('+pend+')',{v:'secondary',a:'reqsTab',d:{id:r.id}});
 h+='<div class="card">'+[['חוג',a.full],['כתובת החוג',addrOf(a)],['מסיע/ה',D.parents[r.driver].name],['מועד',wd(r.date)+' · '+r.time]].filter(function(x){return x[1]}).map(function(x){return '<div class="kv"><span>'+x[0]+'</span><span>'+esc(x[1])+'</span></div>'}).join('')+'<div class="row wrap g2" style="padding-top:8px">'+StatusChip('verified','רישיון מאומת')+StatusChip('verified','ביטוח מאומת')+'</div></div>';
 if(r.status==='open'||r.status==='full')h+=Btn('ביטול ההסעה',{v:'danger',sm:true,icon:'trash',a:'askCancel',d:{id:r.id}});
 return Screen({role:'driver',title:esc(a.full),sub:wd(r.date)+' · '+r.time,bubble:DIR[r.dir].n+', '+DIR[r.dir].long,back:true,nav:'rides',actions:profBtn(),body:h});
}
/* ================= parent: profile ================= */
function viewProfile(){
 var u=me(),multi=myKids(u).length>1,h='';
 h+='<div class="card"><div class="act-hd">'+Avatar(u.name,'aqua',56,u.name)+'<div class="grow"><h3 class="t3">'+esc(u.name)+'</h3><div class="bsm mut">'+esc(u.phone)+' · '+esc(u.area)+'</div>'+AddrLine('הכתובת שלי',u)+'</div></div><div class="row wrap g2">'+
  (u.drive?StatusChip('verified','מורשה להסיע'):StatusChip('missing','לא מורשה להסיע'))+(u.lic?StatusChip('verified','רישיון מאומת'):StatusChip('missing','רישיון לא מאומת'))+(u.ins?StatusChip('verified','ביטוח מאומת'):StatusChip('missing','ביטוח לא מאומת'))+'</div>'+
  (u.drive?'':'<p class="cap mut">רק הורה שמנהל החוג אישר יכול לפתוח הסעה.</p>')+'</div>';
 if(multi)h+='<h2 class="t4">הילדים שלי</h2>';
 myKids(u).forEach(function(k){
  h+='<div class="card">'+(multi?'':'<h3 class="t4">הילד שלי</h3>')+'<div class="row">'+Avatar(k.name,'blush',48,k.name)+'<div class="grow"><div class="bs">'+esc(k.name)+'</div><div class="cap mut">'+areaIn(k.area)+'</div>'+AddrLine('כתובת הילד',k)+'</div></div></div>';
  h+='<h2 class="t4">החוגים של '+esc(first(k.name))+'</h2>';
  k.acts.forEach(function(id){var a=act(id);h+='<div class="card"><div class="act-hd"><div class="actic">'+ic(a.icon,26)+'</div><div class="grow"><h3 class="t4">'+esc(a.full)+'</h3><div class="cap mut">'+a.days.map(function(d){return 'יום '+d}).join(', ')+' · '+a.start+'–'+a.end+'</div><div class="cap mut">'+esc(a.place)+'</div>'+AddrLine('כתובת החוג',a)+'</div></div></div>'});
 });
 if(u.drive){
  /* history: rides from before this week (this week's finished rides stay in "השבוע") */
  var wS=dstr(dayAdd(now(),-now().getDay())),old=D.rides.filter(function(r){return r.driver===u.id&&r.date<wS}).sort(function(a,b){return rdt(b)-rdt(a)});
  h+='<h2 class="t4">היסטוריית הסעות</h2>'+(old.length?old.map(function(r){return rideCard(r,[])}).join(''):Empty('clock','אין עדיין היסטוריית הסעות','הסעות משבועות קודמים יופיעו כאן.'));
 }
 h+=Btn('החלפת משתמש',{v:'secondary',a:'logout'});
 return Screen({role:'parent',title:'הפרופיל שלי',back:'goHome',nav:'profile',body:h});
}
/* ================= child ================= */
function viewChild(){
 var kid=D.kids[S.role]||D.kids.noam,pl=plan(kid),h='',today=dstr(now());
 var nr=kidRides(kid.id).filter(function(r){return r.status!=='completed'&&r.date>=today})[0];
 var bub=nr?'ההסעה הבאה שלך ביום '+dayOf(nr.date)+' ב-'+nr.time+', עם '+esc(first(D.parents[nr.driver].name))+'.':'עוד אין לך הסעה מסודרת. ההורה שלך שולח בקשה.';
 pl.forEach(function(s){
  var placed=s.to&&s.to.state==='ok'&&s.from&&s.from.state==='ok',rows=[];
  ['to','from'].forEach(function(dir){
   var x=s[dir];
   if(!x){rows.push(RideRow(null,{dir:dir,long:true}));return}
   rows.push(RideRow(x.r,{long:true,noSeats:true,sub:sideSub(x)}));
   if(x.state!=='ok')return;
   var ai=arrInfo(x.r,kid.id),w=windowState(x.r);
   if(ai)rows.push(Note('הגעתי בבטחה · אושר '+(ai.who==='child'?'על ידי':'על ידי ההורה')+(ai.who==='child'?' הילד':'')+' ב-'+hhmm(ai.at),'ok','shield'));
   else if(w==='open'&&x.r.status!=='cancelled')rows.push(Btn('הגעתי בבטחה',{v:'success',icon:'shield',a:'kidArrive',d:{id:x.r.id}}));
  });
  h+=ActivityCard({act:s.act,date:s.date,chip:StatusChip(placed?'placed':'unplaced',null,true),rows:rows});
 });
 var planned={};pl.forEach(function(s){planned[s.act]=1});
 kid.acts.filter(function(a){return !planned[a]}).forEach(function(id){
  var a=act(id);
  h+='<article class="card act"><div class="act-hd"><div class="actic">'+ic(a.icon,26)+'</div><div class="grow"><h3 class="t3">'+esc(a.full)+'</h3><div class="bsm mut">'+a.days.map(function(d){return 'יום '+d}).join(', ')+' · '+a.start+'</div></div>'+StatusChip('unplaced',null,true)+'</div>'+Why('ההורה שלך עדיין לא שלח בקשה להסעה לחוג הזה.')+'</article>';
 });
 h+=Btn('החלפת משתמש',{v:'ghost',a:'logout'});
 return Screen({role:'child',kicker:'הסעות לחוגים',title:'שלום, '+esc(first(kid.name)),bubble:bub,mascot:96,look:'right',home:true,page:'השיבוץ שלי',body:h});
}
/* ================= admin ================= */
function admStats(){
 var up=D.rides.filter(function(r){return (r.status==='open'||r.status==='full')&&r.date>=dstr(now())}).length;
 var wait=Object.keys(D.parents).filter(function(k){return admState(D.parents[k])==='wait'}).length;
 return {kids:Object.keys(D.kids).length,parents:Object.keys(D.parents).length,acts:Object.keys(D.acts).length,up:up,wait:wait,sched:D.ann.filter(function(a){return a.status==='sched'}).length};
}
function admState(p){return p.drive?'ok':p.ver?'no':'wait'}
function searchBox(key,ph){return '<div class="search">'+ic('search',20)+'<input class="in" data-search="'+key+'" placeholder="'+ph+'" value="'+esc(S.q[key]||'')+'" aria-label="'+ph+'"></div>'}
function editMark(){return '<span class="edic" aria-hidden="true">'+ic('edit',18)+'</span>'}
function parentsList(){
 var q=(S.q.parents||'').trim(),pf=S.parF==='wait'?'wait':'all',l=Object.keys(D.parents).map(function(k){return D.parents[k]}).filter(function(p){return (!q||(p.name+p.phone+p.area).indexOf(q)>=0)&&(pf==='all'||admState(p)===pf)});
 var h='<div class="cap mut">נמצאו '+l.length+' הורים</div><div class="cols">';
 l.forEach(function(p){
  var s=admState(p),kn=Object.keys(D.kids).filter(function(k){return D.kids[k].parent===p.id}).length;
  h+='<button type="button" class="card"'+da('admOpen',{v:'parentForm',id:p.id})+'><div class="lrow">'+Avatar(p.name,p.drive?'sky':'aqua',48,p.name)+'<div class="grow"><div class="bs">'+esc(p.name)+'</div><div class="cap mut">'+esc(p.phone)+' · '+esc(p.area)+' · '+kn+' ילדים</div></div>'+(s==='ok'?StatusChip('verified'):s==='wait'?StatusChip('pending','ממתין לאימות'):StatusChip('rejected','לא מאושר'))+editMark()+'</div></button>';
 });
 return h+'</div>';
}
function kidWait(k){var p=D.parents[k.parent];return !!p&&admState(p)==='wait'}
function kidsList(){
 var q=(S.q.kids||'').trim(),kf=S.kidF==='wait'?'wait':'all',l=Object.keys(D.kids).map(function(k){return D.kids[k]}).filter(function(k){var p=D.parents[k.parent];return (kf==='all'||kidWait(k))&&(!q||(k.name+(p?p.name:'')+k.acts.map(function(a){return act(a).name}).join(' ')+k.area).indexOf(q)>=0)});
 var h='<div class="cap mut">נמצאו '+l.length+' ילדים</div><div class="cols">';
 l.forEach(function(k){
  var p=D.parents[k.parent];
  h+='<button type="button" class="card"'+da('admOpen',{v:'kidForm',id:k.id})+'><div class="lrow">'+Avatar(k.name,'blush',48,k.name)+'<div class="grow"><div class="bs">'+esc(k.name)+'</div><div class="cap mut">'+(k.age?(k.gender==='f'?'בת ':'בן ')+k.age+' · ':'')+'הורה: '+esc(p?p.name:'לא משויך')+' · '+k.acts.map(function(x){return esc(act(x).name)}).join(', ')+'</div></div>'+(!k.active?StatusChip('missing','לא פעיל'):kidWait(k)?StatusChip('pending','ממתין לאימות'):StatusChip('approved','פעיל'))+editMark()+'</div></button>';
 });
 return h+'</div>';
}
function actsList(){
 var q=(S.q.acts||'').trim(),l=Object.keys(D.acts).map(function(k){return D.acts[k]}).filter(function(a){return !q||(a.name+a.place).indexOf(q)>=0});
 var h='<div class="cap mut">נמצאו '+l.length+' חוגים</div><div class="cols">';
 l.forEach(function(a){
  var n=Object.keys(D.kids).filter(function(k){return D.kids[k].acts.indexOf(a.id)>=0}).length;
  h+='<button type="button" class="card"'+da('admOpen',{v:'actForm',id:a.id})+'><div class="lrow"><div class="actic">'+ic(a.icon||'ball',26)+'</div><div class="grow"><div class="bs">'+esc(a.full)+'</div><div class="cap mut">'+a.days.map(function(d){return 'יום '+d}).join(', ')+' · '+a.start+'–'+a.end+' · '+n+' משתתפים</div><div class="cap mut">'+esc(a.place)+'</div></div>'+editMark()+'</div></button>';
 });
 return h+'</div>';
}
function admRideRows(a,t){
 var we=weekEnd(),ws=dstr(dayAdd(now(),-now().getDay()));
 return D.rides.filter(function(r){
  return r.act===a.id&&(t==='future'?r.date>we:r.date>=ws&&r.date<=we);
 }).sort(function(x,y){return rdt(x)-rdt(y)});
}
function AdmActStrip(a,f){
 var rs=admRideRows(a,f),key='adm|'+f+'|'+a.id,open=S.cards.hasOwnProperty(key)?S.cards[key]:rs.length>0,id='adm_'+f+'_'+a.id;
 var sub='יום '+a.days.join(', ')+' · '+a.start+'–'+a.end,sum=rs.length?rs.length+(rs.length===1?' הסעה':' הסעות'):'אין הסעות';
 var body=rs.length?rs.map(function(r){var d=D.parents[r.driver];
  return '<button type="button" class="arow"'+da('admOpen',{v:'rideForm',id:r.id})+'>'+Avatar(d?d.name:'?',r.dir==='to'?'sky':'peach',36,d?d.name:'מסיע לא ידוע')+'<span class="grow"><span class="bs">'+wd(r.date)+' · '+r.time+'</span><span class="cap mut">'+esc(d?d.name:'מסיע לא ידוע')+' · '+esc(r.area)+' · '+(r.total-r.free)+'/'+r.total+' מקומות</span></span><span class="col" style="gap:4px;align-items:flex-end">'+DirChip(r.dir)+rideChip(r)+'</span>'+editMark()+'</button>'}).join(''):'<p class="cap mut">אין הסעות להצגה בחוג הזה.</p>';
 return '<article class="card act" data-card="'+esc(key)+'"><button type="button" class="act-hd tog" aria-expanded="'+open+'" aria-controls="'+id+'" aria-label="'+esc(togLabel(a.full,sum,open))+'"'+da('toggleCard',{key:key,name:a.full,date:sum})+'>'+
  '<div class="actic">'+ic(a.icon||'ball',26)+'</div><div class="grow"><h3 class="t3">'+esc(a.full)+'</h3><div class="bsm mut">'+sub+'</div><div class="bsm mut sum">'+sum+'</div></div><span class="chev">'+ic('down',22)+'</span></button>'+
  '<div class="cwrap'+(open?'':' closed')+'" id="'+id+'"><div class="cin"><div class="cbd">'+body+'</div></div></div></article>';
}
function viewAdmRides(){
 var t=S.admRideTab==='future'?'future':'week',acts=Object.keys(D.acts).map(function(k){return D.acts[k]});
 var cnt=function(x){return acts.reduce(function(n,a){return n+admRideRows(a,x).length},0)};
 var h=Tabs([['week','השבוע',cnt('week')||''],['future','מועדים עתידיים',cnt('future')||'']],t,'admRideTab');
 h+=acts.length?acts.map(function(a){return AdmActStrip(a,t)}).join(''):Empty('ball','אין חוגים','אפשר להוסיף חוג בכפתור הפלוס.');
 return Screen({role:'admin',kicker:'מנהל החוג',title:'ניהול הסעות',nav:'rides',actions:admHdr(),body:h});
}
function admHdr(){return '<button type="button" class="circ" data-a="admProfile" aria-label="הפרופיל שלי">'+ic('user',22)+'</button>'}
function AdminNav(cur){
 var items=[['dash','סקירה','home'],['rides','ניהול הסעות','car'],['msgs','הודעות','mega']];
 return '<nav class="nav" aria-label="ניווט ראשי"><div class="in">'+items.map(function(t){return '<button type="button" class="nav-i" '+(cur===t[0]?'aria-current="page"':'')+da('admTab',{v:t[0]})+'>'+ic(t[2])+t[1]+'</button>'}).join('')+'</div>'+
  '<button type="button" class="fab" data-a="plus" aria-label="הוספה: הוספת הורה, ילד או חוג, פרסום התראה, כתיבת הודעה, פתיחת הסעה" aria-haspopup="dialog">'+ic('plus')+'</button></nav>';
}
function AnnStrip(o){
 var l=D.ann.filter(function(a){return a.aud===o.id}).reverse(),key='ann|'+o.id,open=S.cards.hasOwnProperty(key)?S.cards[key]:l.length>0,id='ann_'+o.id;
 var sum=l.length?l.length+(l.length===1?' התראה':' התראות'):'אין התראות';
 var body=l.length?l.map(function(a){return '<button type="button" class="arow"'+da('annEdit',{id:a.id})+'><span class="grow"><span class="bs">'+esc(a.title)+'</span><span class="cap mut">'+esc(a.when)+'</span><span class="bsm">'+esc(a.body)+'</span></span>'+(a.status==='sent'?StatusChip('approved','נשלחה'):StatusChip('pending','מתוזמנת'))+editMark()+'</button>'}).join(''):'<p class="cap mut">עדיין לא נשלחו התראות ל'+esc(o.full)+'.</p>';
 return '<article class="card act" data-card="'+esc(key)+'"><button type="button" class="act-hd tog" aria-expanded="'+open+'" aria-controls="'+id+'" aria-label="'+esc(togLabel(o.full,sum,open))+'"'+da('toggleCard',{key:key,name:o.full,date:sum})+'>'+
  '<div class="actic">'+ic(o.icon,26)+'</div><div class="grow"><h3 class="t3">'+esc(o.full)+'</h3><div class="bsm mut">'+o.sub+'</div><div class="bsm mut sum">'+sum+'</div></div><span class="chev">'+ic('down',22)+'</span></button>'+
  '<div class="cwrap'+(open?'':' closed')+'" id="'+id+'"><div class="cin"><div class="cbd">'+body+'</div></div></div></article>';
}
function viewAdmin(){
 if(S.admTab==='rides')return viewAdmRides();
 if(S.admTab==='msgs')return viewAdmMsgs();
 var s=admStats(),h='';
 if(s.wait)h+='<button type="button" class="card attn"'+da('dataOpen',{v:'parents',f:'wait'})+'><div class="lrow"><div class="actic">'+ic('clock',26)+'</div><div class="grow"><div class="bs">דורש טיפול</div><div class="cap mut">'+s.wait+(s.wait===1?' הורה ממתין':' הורים ממתינים')+' לאימות</div></div>'+ic('chevron')+'</div></button>';
 var tile=function(icon,n,label,cat){return '<button type="button" class="card"'+da('dataOpen',{v:cat})+'><div class="lrow"><div class="actic">'+ic(icon,26)+'</div><div class="grow"><div class="bs">'+label+'</div></div><b class="t3">'+n+'</b>'+ic('chevron')+'</div></button>'};
 h+=tile('users',s.parents,'הורים','parents')+tile('user',s.kids,'ילדים','kids')+tile('ball',s.acts,'חוגים','acts')+'<button type="button" class="card"'+da('admTab',{v:'rides'})+'><div class="lrow"><div class="actic">'+ic('car',26)+'</div><div class="grow"><div class="bs">הסעות קרובות</div></div><b class="t3">'+s.up+'</b>'+ic('chevron')+'</div></button>';
 h+='<div class="sec-t sec-gap"><h2 class="t4">התראות לכל החוגים</h2>'+Btn('לכל ההתראות',{v:'secondary',sm:true,inline:true,a:'msgsOpen'})+'</div>';
 h+=Object.keys(D.acts).map(function(k){var a=D.acts[k];return AnnStrip({id:a.id,full:a.full,icon:a.icon||'ball',sub:'התראות להורי החוג'})}).join('');

 
 return Screen({role:'admin',kicker:'מנהל החוג',title:'סקירה',nav:'dash',actions:admHdr(),body:h});
}
function viewAdmMsgs(){
 var t=S.msgTab||'ann',h=Tabs([['ann','התראות להורים'],['talk','לוח הודעות שיתופי']],t,'msgTab');
 if(t==='ann'){
  h+=Btn('התראה חדשה',{icon:'plus',a:'annOpen'});
  if(!D.ann.length)h+=Empty('mega','אין התראות');
  D.ann.slice().reverse().forEach(function(a){h+='<button type="button" class="card"'+da('annEdit',{id:a.id})+'><div class="sec-t"><h3 class="t4">'+esc(a.title)+'</h3><span class="row g2">'+(a.status==='sent'?StatusChip('approved','נשלחה'):StatusChip('pending','מתוזמנת'))+editMark()+'</span></div><div class="cap mut">'+(a.aud==='all'?'כל ההורים':esc(act(a.aud).full))+' · '+esc(a.when)+'</div><p class="bsm">'+esc(a.body)+'</p></button>'});
 }else h+=Note('ההודעה תופיע בלוח ההודעות השיתופי של ההורים, בשם מנהל החוג.','info')+talkBody(ADMIN_U);
 return Screen({role:'admin',kicker:'מנהל החוג',title:'הודעות',nav:'msgs',actions:admHdr(),body:h});
}
function hubList(){
 var q=(S.q.all||'').trim();
 if(!q){
  var row=function(icon,n,label,cat){return '<button type="button" class="card"'+da('dataOpen',{v:cat})+'><div class="lrow"><div class="actic">'+ic(icon,26)+'</div><div class="grow"><div class="bs">'+label+'</div></div><span class="cap mut">'+n+'</span>'+ic('chevron')+'</div></button>'};
  return row('users',Object.keys(D.parents).length,'הורים','parents')+row('user',Object.keys(D.kids).length,'ילדים','kids')+row('ball',Object.keys(D.acts).length,'חוגים','acts')+row('shield',D.accounts.length,'חשבונות כניסה','accs')+
   '<button type="button" class="card"'+da('dataImport')+'><div class="lrow"><div class="actic">'+ic('upload',26)+'</div><div class="grow"><div class="bs">ייבוא מרוכז</div><div class="cap mut">הדבקת רשימה</div></div>'+ic('chevron')+'</div></button>';
 }
 var sv={p:S.q.parents,k:S.q.kids,a:S.q.acts},h='';
 S.q.parents=S.q.kids=S.q.acts=q;
 [['הורים',parentsList],['ילדים',kidsList],['חוגים',actsList]].forEach(function(x){var t=x[1]();if(t.indexOf('class="card"')>=0)h+='<h2 class="t4">'+x[0]+'</h2>'+t});
 S.q.parents=sv.p;S.q.kids=sv.k;S.q.acts=sv.a;
 return h||Empty('search','לא נמצאו תוצאות');
}
function viewAdmData(){
 return Screen({role:'admin',kicker:'הפרופיל שלי',title:'ניהול נתונים',back:true,body:searchBox('all','חיפוש בכל הנתונים')+'<div id="listbox" class="stack">'+hubList()+'</div>'});
}

function genderFld(name){
 var v=S.form[name]||'',e=S.errs[name];
 return '<div class="field"><span class="lbl2">'+ic('user')+'מין <span class="req">*</span></span><div class="seg" role="group" aria-label="מין">'+[['m','בן'],['f','בת']].map(function(x){var on=v===x[0];return '<button type="button" aria-pressed="'+on+'"'+da('setS',{f:name,v:x[0]})+'>'+(on?ic('check',16):'')+x[1]+'</button>'}).join('')+'</div>'+(e?'<div class="err" role="alert">'+ic('alert',14)+e+'</div>':'')+'</div>';
}
function fld(label,icon,name,o){
 o=o||{};var v=S.form[name]==null?'':S.form[name],e=S.errs[name],id='f_'+name,req=o.req?' <span class="req">*</span>':'',inp;
 if(o.sel)inp='<select id="'+id+'" class="in'+(e?' bad':'')+'" data-f="'+name+'">'+(o.ph?'<option value="">'+o.ph+'</option>':'')+o.sel.map(function(x){var val=Array.isArray(x)?x[0]:x,lb=Array.isArray(x)?x[1]:x;return '<option value="'+esc(val)+'" '+(String(v)===String(val)?'selected':'')+'>'+esc(lb)+'</option>'}).join('')+'</select>';
 else if(o.area)inp='<textarea id="'+id+'" class="in'+(e?' bad':'')+'" rows="3" data-f="'+name+'">'+esc(v)+'</textarea>';
 else inp='<input id="'+id+'" class="in'+(e?' bad':'')+'" type="'+(o.type||'text')+'" data-f="'+name+'" value="'+esc(v)+'" '+(o.ph?'placeholder="'+esc(o.ph)+'"':'')+'>';
 return '<div class="field"><label for="'+id+'">'+ic(icon)+label+req+'</label>'+inp+(e?'<div class="err" role="alert">'+ic('alert',14)+e+'</div>':'')+'</div>';
}
function formFoot(delId){
 return '<div class="btns">'+Btn('ביטול',{v:'secondary',a:'back'})+Btn('שמירה',{icon:'check',a:'formSave'})+'</div>'+(delId?Btn('מחיקה',{v:'danger',sm:true,icon:'trash',a:'formDel'}):'');
}
function viewParentForm(){
 var id=S.view.id,ks=id?Object.keys(D.kids).filter(function(k){return D.kids[k].parent===id}):[],h='';
 h+=fld('שם פרטי','user','first',{req:1})+fld('שם משפחה','user','last',{req:1})+fld('מספר טלפון','phone','phone',{req:1,type:'tel'})+fld('אימייל','mail','email',{req:1,type:'email'})+fld('כתובת מלאה','home','addr',{req:1})+fld('שכונה','pin','area',{req:1,sel:AREAS})+fld('יישוב','pin','city',{req:1});
 if(!id)h+='<div class="card"><h3 class="t4">הילד/ה</h3>'+fld('שם פרטי הילד/ה','user','kname',{req:1})+fld('גיל','cal','kage',{req:1,type:'number'})+genderFld('kgender')+'<p class="cap mut">הילד/ה נוצר/ת יחד עם ההורה, ושם המשפחה שלו/ה כשם המשפחה של ההורה. שיוך לחוגים נעשה במסך הילד.</p></div>';
 if(id)h+='<div class="card"><h3 class="t4">ילדים משויכים</h3><div class="row wrap g2">'+(ks.length?ks.map(function(k){return chip('blush','',D.kids[k].name)}).join(''):'<span class="bsm mut">אין ילדים משויכים</span>')+'</div><p class="cap mut">שיוך ילד נעשה במסך הילד.</p></div>';
 h+='<div class="card"><h3 class="t4">אימות והרשאות</h3>'+fld('מורשה להסיע','car','drive',{sel:[['1','כן'],['0','לא']]})+((id&&!ks.length)?'<p class="cap mut">אפשר לאשר הסעה רק להורה שמשויך אליו ילד.</p>':'')+fld('רישיון','shield','lic',{sel:[['1','מאומת'],['0','לא מאומת']]})+fld('ביטוח','shield','ins',{sel:[['1','מאומת'],['0','לא מאומת']]})+fld('בדיקת רקע','shield','bg',{sel:[['1','מאומת'],['0','לא מאומת']]})+'</div>';
 return Screen({role:'admin',kicker:'ניהול הורים',title:id?'עריכת הורה':'הוספת הורה',back:true,body:h+formFoot(id)});
}
function viewKidForm(){
 var id=S.view.id,f=S.form,h='';
 h+='<div class="card"><h3 class="t4">הילד/ה</h3>'+fld('שם פרטי','user','first',{req:1})+fld('שם משפחה','user','last',{req:1})+fld('גיל','cal','age',{req:1,type:'number'})+genderFld('gender')+'</div>';
 h+='<div class="card"><h3 class="t4">ההורה</h3>'+fld('שם פרטי הורה','user','pfirst',{req:1})+fld('שם משפחה הורה','user','plast',{req:1})+fld('מספר טלפון','phone','phone',{req:1,type:'tel'})+'<p class="cap mut">מספר טלפון שכבר רשום להורה קיים משייך אליו את הילד/ה. מספר חדש יוצר הורה חדש שממתין לאימות.</p></div>';
 h+='<div class="card"><h3 class="t4">כתובת</h3>'+fld('כתובת מלאה','home','addr',{req:1})+fld('שם השכונה','pin','area',{req:1,sel:AREAS})+fld('יישוב','pin','city',{req:1})+'</div>';
 h+='<div class="card"><h3 class="t4">חוגים</h3><div class="field"><span class="lbl2">'+ic('ball')+'שם החוג <span class="req">*</span></span><div class="seg">'+Object.keys(D.acts).map(function(a){var on=f.acts.indexOf(a)>=0;return '<button type="button" aria-pressed="'+on+'"'+da('toggle',{f:'acts',v:a})+'>'+(on?ic('check',16):'')+esc(act(a).name)+'</button>'}).join('')+'</div>'+(S.errs.acts?'<div class="err" role="alert">'+ic('alert',14)+S.errs.acts+'</div>':'')+'</div>'+'</div>';
 h+=fld('הערות להסעה','edit','notes',{area:1});
 if(id)h+='<div class="field"><span class="lbl2">סטטוס</span><div class="seg"><button type="button" aria-pressed="'+!!f.active+'"'+da('setF',{f:'active',v:'1'})+'>פעיל</button><button type="button" aria-pressed="'+!f.active+'"'+da('setF',{f:'active',v:'0'})+'>לא פעיל</button></div></div>';
 return Screen({role:'admin',kicker:'ניהול ילדים',title:id?'עריכת ילד':'הוספת ילד',back:true,body:h+formFoot(id)});
}
function viewActForm(){
 var id=S.view.id,f=S.form,h='';
 h+=fld('שם החוג','ball','name',{req:1})+fld('מקום / אולם','pin','place',{req:1})+fld('כתובת מלאה','home','addr',{req:1})+fld('יישוב','pin','city',{req:1});
 h+='<div class="field"><span class="lbl2">'+ic('cal')+'ימים בשבוע <span class="req">*</span></span><div class="seg days7">'+DAYS.map(function(d){var on=f.days.indexOf(d)>=0;return '<button type="button" aria-pressed="'+on+'"'+da('toggle',{f:'days',v:d})+'>'+d+'</button>'}).join('')+'</div>'+(S.errs.days?'<div class="err" role="alert">'+ic('alert',14)+S.errs.days+'</div>':'')+'</div>';
 h+='<div class="two">'+fld('שעת התחלה','clock','start',{req:1,type:'time'})+fld('שעת סיום','clock','end',{req:1,type:'time'})+'</div>';
 h+=fld('אייקון','sparkle','icon',{sel:[['ball','כדור'],['judo','אומנויות לחימה'],['palette','אומנות'],['music','מוזיקה']]});
 return Screen({role:'admin',kicker:'ניהול חוגים',title:id?'עריכת חוג':'הוספת חוג',back:true,body:h+formFoot(id)});
}
function annInit(){return {title:'',aud:'all',body:'',date:'',time:''}}
function audCount(aud){
 if(aud==='all')return Object.keys(D.parents).length;
 var s={};Object.keys(D.kids).forEach(function(k){if(D.kids[k].acts.indexOf(aud)>=0)s[D.kids[k].parent]=1});return Object.keys(s).length;
}
function viewAnn(){
 var f=S.form||(S.form=annInit()),h='',ed=f.editId?D.ann.filter(function(x){return x.id===f.editId})[0]:null,sent=!!(ed&&ed.status==='sent');
 h+=fld('כותרת ההתראה','mega','title',{req:1})+fld('קהל יעד','users','aud',{req:1,sel:[['all','כל ההורים']].concat(Object.keys(D.acts).map(function(a){return [a,'הורים לחוג '+act(a).name]}))})+fld('תוכן ההתראה','edit','body',{req:1,area:1});
 if(sent)h+=Note('ההתראה כבר נשלחה. שינוי יתעדכן ברשימה ולא יישלח שוב להורים.','info','info');
 else h+='<div class="two">'+fld('תאריך שליחה','cal','date',{type:'date'})+fld('שעה','clock','time',{type:'time'})+'</div>';
 if(!ed)h+='<div class="btns">'+Btn('תזמון לשליחה',{v:'secondary',icon:'clock',a:'annAsk',d:{v:'sched'}})+Btn('שליחה עכשיו',{icon:'send',a:'annAsk',d:{v:'now'}})+'</div>';
 else if(sent)h+=Btn('שמירה',{icon:'check',a:'annSave'});
 else h+='<div class="btns">'+Btn('שמירת תזמון',{v:'secondary',icon:'clock',a:'annSave'})+Btn('שליחה עכשיו',{icon:'send',a:'annAsk',d:{v:'now'}})+'</div>';
 return Screen({role:'admin',kicker:'התראות להורים',title:ed?'עריכת התראה':'התראה חדשה',back:true,body:h});
}
function popView(){var st=S.navStack;S.view=(st&&st.length)?st.pop():null;S.form=null;S.errs={}}
function admPush(v){S.navStack=S.navStack||[];S.navStack.push(S.view);S.view=v;S.errs={};S.modal=null;render()}
function acct(id){return D.accounts.filter(function(a){return a.id===id})[0]||null}
function acctPerson(a){return a.type==='parent'?D.parents[a.who]:a.type==='kid'?D.kids[a.who]:ADMIN_U}
function acctRole(a){var p=acctPerson(a);return a.type==='admin'?'מנהל':a.type==='kid'?'ילד':(p&&p.drive?'הורה מסיע':'הורה')}
function acctTint(a){var p=acctPerson(a);return a.type==='admin'?'lilac':a.type==='kid'?'blush':(p&&p.drive?'sky':'aqua')}
function roleSub(a){
 var p=acctPerson(a);if(!p)return '';
 if(a.type==='admin')return 'ניהול הורים, ילדים וחוגים';
 if(a.type==='kid')return 'ילד';
 var ks=kidsOf(p.id).map(function(id){return first(D.kids[id].name)});
 return (p.drive?'הורה מסיע':'הורה')+(ks.length?' · '+(ks.length>1?'הילדים: ':'הילד/ה: ')+(ks.length<2?ks[0]:ks.slice(0,-1).join(', ')+' ו'+ks[ks.length-1]):'');
}
/* the people on the welcome screen are the active login accounts */
function roleList(){
 return D.accounts.filter(function(a){return a.active&&acctPerson(a)}).map(function(a){return {k:a.who,name:acctPerson(a).name,sub:(FULL&&a.who==='oded')?(SUPER?'משתמש-על':'גישה מלאה')+' · הורה מסיע, מנהל וילד':roleSub(a),tint:(FULL&&a.who==='oded')?'lilac':acctTint(a)}});
}
function genPw(){return 'SR-'+Math.random().toString(36).slice(2,8)}
function digits(s){return String(s||'').replace(/\D/g,'')}
var CATS={
 parents:{t:'הורים',ph:'חיפוש לפי שם, טלפון או שכונה',add:'הוספת הורה',form:'parentForm'},
 kids:{t:'ילדים',ph:'חיפוש לפי שם, הורה, חוג או שכונה',add:'הוספת ילד',form:'kidForm'},
 acts:{t:'חוגים',ph:'חיפוש לפי שם חוג או מקום',add:'הוספת חוג',form:'actForm'},
 accs:{t:'חשבונות כניסה',ph:'חיפוש לפי שם או אימייל',add:'הוספת חשבון',form:'accForm'},
 rides:{t:'הסעות',ph:'חיפוש לפי חוג, מסיע או אזור',add:'פתיחת הסעה בשם מסיע'}
};
function listOf(cat){return {all:hubList,parents:parentsList,kids:kidsList,acts:actsList,accs:accsList,rides:ridesList}[cat]()}
function viewAdmProfile(){
 var h='<div class="card"><div class="act-hd">'+Avatar('מנהל החוג','lilac',56,'מנהל החוג')+'<div class="grow"><h3 class="t3">מנהל החוג</h3><div class="bsm mut">ניהול הורים, ילדים וחוגים</div></div></div><div class="row wrap g2">'+StatusChip('verified','מנהל')+'</div></div>';
 h+='<button type="button" class="opt"'+da('dataHome')+'><span class="actic">'+ic('grid',26)+'</span><span class="grow"><span class="bs">ניהול נתונים</span><span class="cap mut">הורים, ילדים, חוגים, חשבונות כניסה וייבוא מרוכז</span></span></button>';
 h+=Btn('החלפת משתמש',{v:'secondary',a:'logout'});
 return Screen({role:'admin',title:'הפרופיל שלי',back:true,body:h});
}
function viewData(){return viewAdmData()}
function viewDataList(){
 var c=S.view.cat,cfg=CATS[c],h='';
 if(c==='parents'){var nw=Object.keys(D.parents).filter(function(k){return admState(D.parents[k])==='wait'}).length;h+=Tabs([['all','הכל'],['wait','ממתינים לאימות',nw]],S.parF==='wait'?'wait':'all','parF')}
 if(c==='kids'){var nk=Object.keys(D.kids).filter(function(k){return kidWait(D.kids[k])}).length;h+=Tabs([['all','הכל'],['wait','ממתינים לאימות',nk]],S.kidF==='wait'?'wait':'all','kidF')}
 if(c==='rides')h+='<div class="seg" role="group" aria-label="הצגת הסעות">'+[['up','קרובות'],['closed','הסתיימו או בוטלו'],['all','הכל']].map(function(x){var on=(S.rideF||'up')===x[0];return '<button type="button" aria-pressed="'+on+'"'+da('rideF',{v:x[0]})+'>'+(on?ic('check',16):'')+x[1]+'</button>'}).join('')+'</div>';
 h+=Btn(cfg.add,c==='rides'?{icon:'plus',a:'admNewRide'}:{icon:'plus',a:'admOpen',d:{v:cfg.form,id:''}});
 h+=searchBox(c,cfg.ph)+'<div id="listbox" class="stack">'+listOf(c)+'</div>';
 return Screen({role:'admin',kicker:'ניהול נתונים',title:cfg.t,back:true,body:h});
}
function accsList(){
 var q=(S.q.accs||'').trim().toLowerCase(),l=D.accounts.filter(function(a){var p=acctPerson(a);return p&&(!q||(p.name+' '+a.email).toLowerCase().indexOf(q)>=0)});
 var h='<div class="cap mut">נמצאו '+l.length+' חשבונות</div><div class="cols">';
 l.forEach(function(a){var p=acctPerson(a);h+='<button type="button" class="card"'+da('admOpen',{v:'accForm',id:a.id})+'><div class="lrow">'+Avatar(p.name,acctTint(a),48,p.name)+'<div class="grow"><div class="bs">'+esc(p.name)+'</div><div class="cap mut">'+acctRole(a)+' · '+esc(a.email)+'</div></div>'+(a.active?StatusChip('approved','פעיל'):StatusChip('missing','מושעה'))+editMark()+'</div></button>'});
 return h+'</div>'+(l.length?'':Empty('search','לא נמצאו חשבונות'));
}
function ridesList(){
 var q=(S.q.rides||'').trim(),f=S.rideF||'up',today=dstr(now());
 var l=D.rides.filter(function(r){
  var d=D.parents[r.driver],okF=f==='all'||(f==='up'?((r.status==='open'||r.status==='full')&&r.date>=today):(r.status==='completed'||r.status==='cancelled'));
  return okF&&(!q||(act(r.act).full+' '+(d?d.name:'')+' '+r.area).indexOf(q)>=0);
 }).sort(function(a,b){return f==='up'?rdt(a)-rdt(b):rdt(b)-rdt(a)});
 var h='<div class="cap mut">נמצאו '+l.length+' הסעות</div><div class="cols">';
 l.forEach(function(r){var a=act(r.act),d=D.parents[r.driver];
  h+='<button type="button" class="card"'+da('admOpen',{v:'rideForm',id:r.id})+'><div class="lrow"><div class="actic">'+ic(a.icon||'ball',26)+'</div><div class="grow"><div class="bs">'+esc(a.full)+' · '+fd(r.date)+' · '+r.time+'</div><div class="cap mut">'+esc(d?d.name:'מסיע לא ידוע')+' · '+esc(r.area)+' · '+(r.total-r.free)+'/'+r.total+' מקומות</div><div class="row wrap g2">'+DirChip(r.dir)+rideChip(r)+'</div></div>'+editMark()+'</div></button>';
 });
 return h+'</div>'+(l.length?'':Empty('car','אין הסעות להצגה'));
}
function freePeople(){
 var has={};D.accounts.forEach(function(a){has[a.type+':'+a.who]=1});
 var l=[];
 Object.keys(D.parents).forEach(function(k){if(!has['parent:'+k])l.push(['parent:'+k,D.parents[k].name+' (הורה)'])});
 Object.keys(D.kids).forEach(function(k){if(!has['kid:'+k])l.push(['kid:'+k,D.kids[k].name+' (ילד)'])});
 return l;
}
function viewAccForm(){
 var id=S.view.id,f=S.form,a=id?acct(id):null,h='';
 if(a){var p=acctPerson(a);h+='<div class="card"><div class="act-hd">'+Avatar(p.name,acctTint(a),56,p.name)+'<div class="grow"><h3 class="t3">'+esc(p.name)+'</h3><div class="bsm mut">'+acctRole(a)+'</div></div></div></div>'}
 else h+=fld('משתמש','user','who',{req:1,ph:'בחרו משתמש',sel:freePeople()})+(freePeople().length?'':'<p class="cap mut">לכל ההורים והילדים כבר יש חשבון. אפשר להוסיף חשבון אחרי הוספת הורה או ילד.</p>');
 h+=fld('אימייל','mail','email',{req:1,type:'email'});
 h+=fld(id?'סיסמה זמנית חדשה':'סיסמה זמנית','shield','pw',{req:!id,ph:id?'השאירו ריק כדי לא לשנות':''})+Btn('יצירת סיסמה',{v:'secondary',sm:true,icon:'sparkle',a:'genPw'});
 h+=Note('סיסמת דמה. באבטיפוס אין בדיקת סיסמה והיא לא נשמרת.','info','info');
 h+='<div class="field"><span class="lbl2">סטטוס</span><div class="seg"><button type="button" aria-pressed="'+(f.active==='1')+'"'+da('setV',{f:'active',v:'1'})+'>פעיל</button><button type="button" aria-pressed="'+(f.active==='0')+'"'+da('setV',{f:'active',v:'0'})+'>מושעה</button></div><p class="cap mut">חשבון מושעה לא מופיע במסך הכניסה.</p></div>';
 return Screen({role:'admin',kicker:'חשבונות כניסה',title:id?'עריכת חשבון':'הוספת חשבון',back:true,body:h+formFoot(a&&a.type==='admin'?null:id)});
}
function rideLocked(r){return D.reqs.some(function(q){return reqState(q)!=='rejected'&&(q.out===r.id||q.back===r.id)})}
function viewRideForm(){
 var id=S.view.id,r=ride(id),f=S.form,a=act(r.act),d=D.parents[r.driver],kids=approvedKids(r),done=(r.status==='completed'||r.status==='cancelled'),locked=rideLocked(r),h='';
 h+='<div class="card"><div class="row wrap g2">'+rideChip(r,true)+DirChip(r.dir,true)+'</div>'+SeatMeter(r.total-r.free,r.total)+'<div class="kv"><span>מסיע/ה</span><span>'+esc(d?d.name:'לא ידוע')+'</span></div>'+(kids.length?'<div class="kv"><span>ילדים מאושרים</span><span>'+kids.map(function(k){return esc(D.kids[k]?first(D.kids[k].name):'')}).join(', ')+'</span></div>':'')+'</div>';
 if(done)return Screen({role:'admin',kicker:'ניהול הסעות',title:'פרטי הסעה',back:true,body:h+'<div class="card">'+[['חוג',a.full],['מועד',wd(r.date)+' · '+r.time],['אזור',r.area]].map(function(x){return '<div class="kv"><span>'+x[0]+'</span><span>'+esc(x[1])+'</span></div>'}).join('')+'</div>'+Note('הסעה שהסתיימה או בוטלה אי אפשר לערוך.','info','info')+Btn('חזרה',{v:'secondary',a:'back'})});
 if(locked)h+='<div class="card">'+[['חוג',a.full],['כיוון',DIR[r.dir].n],['תאריך',wd(r.date)]].map(function(x){return '<div class="kv"><span>'+x[0]+'</span><span>'+esc(x[1])+'</span></div>'}).join('')+'</div>'+Note('כשיש להסעה בקשות הצטרפות פעילות אי אפשר לשנות חוג, כיוון ותאריך. אפשר לשנות שעה, אזור ומספר מקומות, או לבטל את ההסעה.','info','info');
 h+='<div class="card">';
 if(!locked){
  h+=fld('חוג','ball','act',{req:1,sel:Object.keys(D.acts).map(function(k){return [k,D.acts[k].full]})});
  h+='<div class="field"><span class="lbl2">'+ic('car')+'כיוון <span class="req">*</span></span><div class="seg"><button type="button" aria-pressed="'+(f.dir==='to')+'"'+da('setV',{f:'dir',v:'to'})+'>'+ic('out')+'הלוך · אל החוג</button><button type="button" class="o" aria-pressed="'+(f.dir==='from')+'"'+da('setV',{f:'dir',v:'from'})+'>'+ic('back')+'חזור · הביתה</button></div></div>';
  h+=fld('תאריך','cal','date',{req:1,type:'date'});
 }
 h+=fld('שעה','clock','time',{req:1,type:'time'})+fld(f.dir==='from'?'אזור הורדה':'אזור איסוף','pin','area',{req:1,sel:AREAS})+fld('מספר מקומות ברכב (כולל הילד של המסיע)','users','total',{req:1,type:'number'})+'</div>';
 h+='<div class="btns">'+Btn('חזרה',{v:'secondary',a:'back'})+Btn('שמירה',{icon:'check',a:'formSave'})+'</div>';
 if(r.status==='open'||r.status==='full')h+=Btn('ביטול ההסעה',{v:'danger',sm:true,icon:'trash',a:'askCancel',d:{id:id}});
 return Screen({role:'admin',kicker:'ניהול הסעות',title:'עריכת הסעה',back:true,body:h});
}
/* ----- delete: guards and confirmation ----- */
function delGuard(){
 var v=S.view,id=v.id;
 if(v.name==='parentForm'&&(D.rides.some(function(r){return r.driver===id})||D.reqs.some(function(q){return q.parent===id})))return 'אי אפשר למחוק: יש להורה הסעות או בקשות. אפשר להגדיר אותו כלא מורשה להסיע.';
 if(v.name==='kidForm'){
  var k=D.kids[id],p=k&&k.parent;
  if(p&&D.parents[p]&&D.parents[p].drive&&kidsOf(p).length<2)return 'אי אפשר למחוק: זה הילד היחיד של '+D.parents[p].name+', שמורשה להסיע.';
  if(D.reqs.some(function(q){return q.child===id})||D.rides.some(function(r){return r.dchild===id}))return 'אי אפשר למחוק: יש לילד בקשות או הסעות. אפשר לסמן אותו "לא פעיל".';
 }
 if(v.name==='actForm'&&(D.rides.some(function(r){return r.act===id})||D.reqs.some(function(q){return q.act===id})))return 'אי אפשר למחוק חוג שיש לו הסעות או בקשות.';
 if(v.name==='accForm'){var a=acct(id);if(a&&a.type==='admin')return 'אי אפשר למחוק את חשבון המנהל.'}
 return '';
}
function delInfo(){
 var v=S.view,id=v.id,hasAcc=function(t){return D.accounts.some(function(a){return a.who===id&&a.type===t})};
 if(v.name==='parentForm'){var n=kidsOf(id).length;return {name:D.parents[id].name,text:'הפעולה אינה ניתנת לביטול.'+(n?' '+n+(n===1?' ילד יישאר':' ילדים יישארו')+' בלי הורה משויך.':'')+(hasAcc('parent')?' חשבון הכניסה שלו יימחק.':'')}}
 if(v.name==='kidForm')return {name:D.kids[id].name,text:'הפעולה אינה ניתנת לביטול.'+(hasAcc('kid')?' חשבון הכניסה שלו יימחק.':'')};
 if(v.name==='actForm'){var m=Object.keys(D.kids).filter(function(k){return D.kids[k].acts.indexOf(id)>=0}).length;return {name:D.acts[id].full,text:'הפעולה אינה ניתנת לביטול.'+(m?' החוג יוסר גם מרשימת החוגים של '+m+(m===1?' ילד.':' ילדים.'):'')}}
 var a=acct(id);return {name:'החשבון של '+acctPerson(a).name,text:'המשתמש לא יוכל להיכנס. '+(a.type==='kid'?'הילד':'ההורה')+' עצמו לא יימחק.'};
}
/* ----- bulk import ----- */
var IMP_SAMPLE="שם הורה,טלפון,אימייל,כתובת,שכונה,שם ילד,חוגים\nאורית שמש,050-1234567,orit@example.com,רחוב הדוגמה 8,רמת אביב,דן שמש,כדורסל;אומנות\nאורית שמש,050-1234567,,רחוב הדוגמה 8,רמת אביב,נעה שמש,אומנות\nיוסי בר,050-7654321,,רחוב הדוגמה 9,נווה צדק,איתי בר,ג'ודו";
function impParse(text){
 var lines=String(text||'').replace(/\r/g,'').split('\n'),rows=[],exist={},inFile={},seenKid={},first=true;
 Object.keys(D.parents).forEach(function(k){exist[digits(D.parents[k].phone)]=k});
 lines.forEach(function(ln,i){
  if(!ln.trim())return;
  var c=(ln.indexOf('\t')>=0?ln.split('\t'):ln.split(',')).map(function(x){return x.trim()});
  if(first){first=false;if(/^שם הורה/.test(c[0]))return}
  while(c.length<7)c.push('');
  var r={n:i+1,c:c,e:[],kind:'',pid:null,acts:[]},ph=digits(c[1]),bad=[];
  if(!c[0])r.e.push('חסר שם הורה');
  if(!/^0\d{1,2}-?\d{7}$/.test(c[1]))r.e.push('טלפון לא תקין');
  if(c[2]&&!/^\S+@\S+\.\S+$/.test(c[2]))r.e.push('אימייל לא תקין');
  if(!c[3])r.e.push('חסרה כתובת');
  if(AREAS.indexOf(c[4])<0)r.e.push(c[4]?'שכונה לא מוכרת: '+c[4]:'חסרה שכונה');
  if(!c[5])r.e.push('חסר שם ילד');
  c[6].split(/[;\/]/).map(function(x){return x.trim()}).filter(Boolean).forEach(function(t){
   var id=Object.keys(D.acts).filter(function(k){return D.acts[k].name===t||D.acts[k].full===t})[0];
   if(id){if(r.acts.indexOf(id)<0)r.acts.push(id)}else bad.push(t);
  });
  if(bad.length)r.e.push('חוג לא מוכר: '+bad.join(', '));
  else if(!r.acts.length)r.e.push('חסר חוג');
  if(!r.e.length){
   var kk=ph+'|'+c[5];
   if(exist[ph]){r.pid=exist[ph];r.kind=kidsOf(r.pid).some(function(id){return D.kids[id].name===c[5]})?'dup':'oldParent'}
   else r.kind=inFile[ph]?'sameFile':'newParent';
   if(seenKid[kk])r.kind='dup';
   seenKid[kk]=1;inFile[ph]=1;
  }
  rows.push(r);
 });
 return rows;
}
function impOk(rows){return rows.filter(function(r){return !r.e.length&&r.kind!=='dup'})}
function viewImport(){
 var h='',rows=S.imp.rows;
 h+='<div class="card"><h3 class="t4">הדבקת רשימה</h3><p class="bsm mut">שורה אחת לכל ילד, בעמודות לפי הסדר: שם הורה, טלפון, אימייל (אפשר ריק), כתובת, שכונה, שם ילד, חוגים. עמודות מופרדות בפסיק, או בטאב כשמעתיקים מאקסל. כמה חוגים מפרידים ב-; . הורה עם כמה ילדים חוזר בכמה שורות עם אותו טלפון.</p>'+
  '<div class="field"><label for="impIn">'+ic('edit')+'הרשימה</label><textarea id="impIn" class="in" rows="8" data-imp="1" placeholder="הדביקו כאן">'+esc(S.imp.text)+'</textarea></div>'+
  Btn('בדיקת הרשימה',{icon:'check',a:'impCheck'})+'<div class="btns">'+Btn('הדבקת דוגמה',{v:'secondary',sm:true,a:'impSample'})+Btn('ניקוי',{v:'secondary',sm:true,a:'impClear'})+'</div></div>';
 if(rows){
  var ok=impOk(rows),err=rows.filter(function(r){return r.e.length}).length,dup=rows.filter(function(r){return !r.e.length&&r.kind==='dup'}).length;
  if(!rows.length)h+=Note('לא נמצאו שורות. הדביקו רשימה ולחצו "בדיקת הרשימה".','info','info');
  else{
   h+='<div class="card"><div class="sec-t"><h3 class="t4">תצוגה מקדימה</h3></div><div class="row wrap g2">'+chip('ok','check',ok.length+' תקינות')+(err?chip('no','x',err+' עם שגיאות'):'')+(dup?chip('wait','clock',dup+' כבר קיימות'):'')+'</div></div>';
   rows.forEach(function(r){
    var st=r.e.length?chip('no','x','שגיאה'):r.kind==='dup'?chip('wait','clock','כבר קיים, ידולג'):r.kind==='oldParent'?chip('ok','check','ילד חדש להורה קיים'):r.kind==='sameFile'?chip('ok','check','ילד נוסף לאותו הורה'):chip('ok','check','הורה וילד חדשים');
    h+='<div class="card"><div class="row sb"><span class="cap mut">שורה '+r.n+'</span>'+st+'</div><div class="bs">'+esc(r.c[5]||'(בלי שם ילד)')+' · '+esc(r.acts.map(function(a){return act(a).name}).join(', '))+'</div><div class="cap mut">הורה: '+esc(r.c[0]||'(חסר)')+' · '+esc(r.c[1])+' · '+esc(r.c[4])+'</div>'+(r.e.length?'<div class="err" role="alert">'+ic('alert',14)+esc(r.e.join(' · '))+'</div>':'')+'</div>';
   });
   h+=Note('הורים שיובאו מופיעים כ"ממתין לאימות" ולא מורשים להסיע עד אישור. לא נוצרים להם חשבונות כניסה. אפשר להוסיף אותם בחשבונות כניסה.','info','info');
   h+=Btn(ok.length?'ייבוא '+ok.length+(ok.length===1?' שורה':' שורות'):'אין שורות תקינות לייבוא',{icon:'check',a:'impDo',dis:!ok.length});
  }
 }
 return Screen({role:'admin',kicker:'ניהול נתונים',title:'ייבוא מרוכז',back:true,body:h});
}
function doImport(){
 var rows=impParse(S.imp.text),np={},nP=0,nK=0;
 rows.forEach(function(r){
  if(r.e.length||r.kind==='dup')return;
  var pid=r.pid;
  if(!pid){var ph=digits(r.c[1]);pid=np[ph];if(!pid){D.seq++;pid='p'+D.seq;D.parents[pid]={id:pid,name:r.c[0],phone:r.c[1],email:r.c[2],addr:r.c[3],area:r.c[4],drive:false,lic:0,ins:0,bg:0,ver:null,child:null};np[ph]=pid;nP++}}
  D.seq++;var kid='k'+D.seq;D.kids[kid]={id:kid,name:r.c[5],acts:r.acts.slice(),area:r.c[4],parent:pid,addr:r.c[3],notes:'',active:true};nK++;syncChild(pid);
 });
 var skipped=rows.length-nK;
 S.imp=null;popView();
 toast(nK?'יובאו '+nP+(nP===1?' הורה':' הורים')+' ו-'+nK+(nK===1?' ילד':' ילדים')+(skipped?'. '+skipped+' שורות דולגו.':'.'):'לא יובאו שורות.');
}
/* ================= forms: open / save / delete ================= */
function nameParts(o,fb){var n=String(o&&o.name||'').split(' ');return {first:(o&&o.first)||n[0]||'',last:(o&&o.last)||n.slice(1).join(' ')}}
function kidFormOf(k){var p=D.parents[k.parent]||null,kn=nameParts(k),pn=nameParts(p);return {first:kn.first,last:kn.last,age:k.age?String(k.age):'',gender:k.gender||'',pfirst:pn.first,plast:pn.last,phone:p?p.phone:'',acts:k.acts.slice(),addr:k.addr,city:k.city||'',area:k.area,notes:k.notes,active:k.active}}
function openForm(name,id){
 S.errs={};
 if(name==='parentForm'){var p=id?D.parents[id]:null;S.form=p?{first:p.first||String(p.name).split(' ')[0],last:p.last||String(p.name).split(' ').slice(1).join(' '),phone:p.phone,email:p.email,addr:p.addr,city:p.city||'',area:p.area,drive:p.drive?'1':'0',lic:String(p.lic),ins:String(p.ins),bg:String(p.bg)}:{first:'',last:'',phone:'',email:'',addr:'',city:'',area:AREAS[0],drive:'0',lic:'0',ins:'0',bg:'0',kname:'',kage:'',kgender:''}}
 if(name==='kidForm'){var k=id?D.kids[id]:null;S.form=k?kidFormOf(k):{first:'',last:'',age:'',gender:'',pfirst:'',plast:'',phone:'',acts:[],addr:'',city:'',area:AREAS[0],notes:'',active:true}}
 if(name==='actForm'){var a=id?D.acts[id]:null;S.form=a?{name:a.name,place:a.place,addr:a.addr||'',city:a.city||'',days:a.days.slice(),start:a.start,end:a.end,icon:a.icon}:{name:'',place:'',addr:'',city:'',days:[],start:'17:00',end:'18:30',icon:'ball'}}
 if(name==='accForm'){var ac=id?acct(id):null;S.form={who:'',email:ac?ac.email:'',pw:'',active:(!ac||ac.active)?'1':'0'}}
 if(name==='rideForm'){var rr=ride(id);S.form={act:rr.act,dir:rr.dir,date:rr.date,time:rr.time,area:rr.area,total:String(rr.total)}}
 S.navStack=S.navStack||[];S.navStack.push(S.view);S.view={name:name,id:id||null};render();
}
function saveForm(){
 var v=S.view,f=S.form,e={};
 if(v.name==='parentForm'){
  if(!f.first.trim())e.first='חסר: שם פרטי';
  if(!f.last.trim())e.last='חסר: שם משפחה';
  if(!/^0\d{1,2}-?\d{7}$/.test(f.phone.trim()))e.phone='חסר: מספר טלפון תקין';
  if(!f.email.trim())e.email='חסר: אימייל';
  else if(!/^\S+@\S+\.\S+$/.test(f.email.trim()))e.email='כתובת אימייל לא תקינה';
  if(!f.addr.trim())e.addr='חסר: כתובת מלאה';
  if(!f.city.trim())e.city='חסר: יישוב';
  if(!v.id){
   if(!f.kname.trim())e.kname='חסר: שם הילד/ה';
   if(!(+f.kage>=3&&+f.kage<=18&&Math.round(+f.kage)===+f.kage))e.kage=f.kage?'גיל בין 3 ל-18':'חסר: גיל';
   if(!f.kgender)e.kgender='חסר: מין';
  }
  if(f.drive==='1'&&v.id&&!kidsOf(v.id).length)e.drive='הורה מורשה להסיע חייב להיות משויך לילד. שייכו ילד במסך הילד ואז אשרו הסעה.';
  if(Object.keys(e).length){S.errs=e;render();return}
  var p=v.id?D.parents[v.id]:null;
  if(!p){D.seq++;p=D.parents['p'+D.seq]={id:'p'+D.seq,child:null,ver:null}}
  p.first=f.first.trim();p.last=f.last.trim();p.name=p.first+' '+p.last;p.phone=f.phone.trim();p.email=f.email.trim();p.addr=f.addr.trim();p.city=f.city.trim();p.area=f.area;p.drive=f.drive==='1';p.lic=+f.lic;p.ins=+f.ins;p.bg=+f.bg;p.ver='4.11.2026';
  if(!v.id){D.seq++;var nk='k'+D.seq;D.kids[nk]={id:nk,first:f.kname.trim(),last:p.last,name:f.kname.trim()+' '+p.last,age:Math.round(+f.kage),gender:f.kgender,acts:[],city:p.city,area:p.area,parent:p.id,addr:p.addr,notes:'',active:true};syncChild(p.id)}
    toast('נשמר. '+p.name+' מופיע/ה כ'+({ok:'מאומת',no:'לא מאושר',wait:'ממתין לאימות'})[admState(p)]+'.');
 }
 if(v.name==='kidForm'){
  if(!f.first.trim())e.first='חסר: שם פרטי';
  if(!f.last.trim())e.last='חסר: שם משפחה';
  if(!(+f.age>=3&&+f.age<=18&&Math.round(+f.age)===+f.age))e.age=f.age?'גיל בין 3 ל-18':'חסר: גיל';
  if(!f.gender)e.gender='חסר: מין';
  if(!f.pfirst.trim())e.pfirst='חסר: שם פרטי הורה';
  if(!f.plast.trim())e.plast='חסר: שם משפחה הורה';
  if(!/^0\d{1,2}-?\d{7}$/.test(f.phone.trim()))e.phone='חסר: מספר טלפון תקין';
  if(!f.acts.length)e.acts='חסר: שם החוג (לפחות חוג אחד)';
  if(!f.addr.trim())e.addr='חסר: כתובת מלאה';
  if(!f.city.trim())e.city='חסר: יישוב';
  var k=v.id?D.kids[v.id]:null,oldP=k?k.parent:null,pn=f.pfirst.trim()+' '+f.plast.trim(),ph=digits(f.phone);
  var m=Object.keys(D.parents).map(function(x){return D.parents[x]}).filter(function(x){return digits(x.phone)===ph})[0]||null;
  if(!e.phone&&m&&m.id!==oldP&&m.name!==pn)e.phone='המספר רשום להורה אחר: '+m.name+'. הזינו את שמו, או מספר אחר.';
  if(!e.phone&&m&&oldP&&m.id!==oldP&&D.parents[oldP]&&D.parents[oldP].drive&&kidsOf(oldP).length<2)e.phone='זה הילד היחיד של '+D.parents[oldP].name+', שמורשה להסיע. אי אפשר לנתק אותו.';
  if(Object.keys(e).length){S.errs=e;render();return}
  var p=m||(oldP&&D.parents[oldP]&&kidsOf(oldP).length<2?D.parents[oldP]:null);
  if(!p){D.seq++;p=D.parents['p'+D.seq]={id:'p'+D.seq,child:null,ver:null,email:'',drive:false,lic:0,ins:0,bg:0}}
  p.first=f.pfirst.trim();p.last=f.plast.trim();p.name=pn;p.phone=f.phone.trim();p.addr=p.addr||f.addr.trim();p.city=p.city||f.city.trim();p.area=p.area||f.area;
  if(!k){D.seq++;k=D.kids['k'+D.seq]={id:'k'+D.seq}}
  k.first=f.first.trim();k.last=f.last.trim();k.name=k.first+' '+k.last;k.age=Math.round(+f.age);k.gender=f.gender;k.parent=p.id;k.acts=f.acts.slice();k.addr=f.addr.trim();k.city=f.city.trim();k.area=f.area;k.notes=f.notes;k.active=v.id?!!f.active:true;
  syncChild(k.parent);if(oldP&&oldP!==k.parent)syncChild(oldP);
  toast('נשמר: '+k.name+(v.id?'.':', הורה: '+p.name+'.'));
 }
 if(v.name==='actForm'){
  if(!f.name.trim())e.name='חסר: שם החוג';
  if(!f.place.trim())e.place='חסר: מקום';
  if(!f.addr.trim())e.addr='חסר: כתובת מלאה';
  if(!f.city.trim())e.city='חסר: יישוב';
  if(!f.days.length)e.days='חסר: לפחות יום אחד';
  if(!f.start)e.start='חסר: שעת התחלה';
  if(!f.end)e.end='חסר: שעת סיום';
  else if(f.start&&f.end<=f.start)e.end='שעת הסיום חייבת להיות אחרי ההתחלה';
  if(Object.keys(e).length){S.errs=e;render();return}
  var a=v.id?D.acts[v.id]:null;
  if(!a){D.seq++;a=D.acts['a'+D.seq]={id:'a'+D.seq}}
  a.name=f.name.trim();a.full='חוג '+a.name;a.place=f.place.trim();a.addr=f.addr.trim();a.city=f.city.trim();a.days=f.days.slice();a.start=f.start;a.end=f.end;a.icon=f.icon;
  toast('נשמר: '+a.full+'.');
 }
 if(v.name==='accForm'){
  var a0=v.id?acct(v.id):null,em=f.email.trim().toLowerCase();
  if(!a0&&!f.who)e.who='חסר: משתמש';
  if(!/^\S+@\S+\.\S+$/.test(em))e.email='חסר: כתובת אימייל תקינה';
  else if(D.accounts.some(function(x){return x.id!==v.id&&x.email.toLowerCase()===em}))e.email='האימייל כבר בשימוש בחשבון אחר';
  if(!a0&&f.pw.length<6)e.pw='חסר: סיסמה זמנית (לפחות 6 תווים)';
  else if(f.pw&&f.pw.length<6)e.pw='הסיסמה קצרה מדי (לפחות 6 תווים)';
  if(Object.keys(e).length){S.errs=e;render();return}
  if(!a0){var w=f.who.split(':');D.seq++;a0={id:'ac'+D.seq,type:w[0],who:w[1],email:'',active:true,pwSet:true};D.accounts.push(a0)}
  a0.email=f.email.trim();a0.active=a0.type==='admin'?true:f.active==='1';if(f.pw)a0.pwSet=true;
  toast('נשמר: חשבון הכניסה של '+acctPerson(a0).name+'.');
 }
 if(v.name==='rideForm'){
  var r=ride(v.id),lk=rideLocked(r),tot=Math.round(+f.total);
  if(!f.time)e.time='חסר: שעה';
  if(!lk&&!f.date)e.date='חסר: תאריך';
  if(!f.total||!(tot>=1))e.total='חסר: מספר מקומות';
  else if(tot>8)e.total='עד 8 מקומות';
  else if(tot<r.total-r.free)e.total='כבר תפוסים '+(r.total-r.free)+' מקומות';
  if(Object.keys(e).length){S.errs=e;render();return}
  if(!lk){
   if(f.act!==r.act){r.act=f.act;if(r.dchild&&D.kids[r.dchild]&&D.kids[r.dchild].acts.indexOf(f.act)<0){r.dchild=null;r.free++}}
   r.dir=f.dir;r.date=f.date;
  }
  var occ=r.total-r.free;
  r.time=f.time;r.area=f.area;r.total=tot;r.free=tot-occ;
  if(r.status==='open'||r.status==='full')r.status=r.free>0?'open':'full';
  toast('ההסעה עודכנה.');
 }
 popView();render();
}
function dropAccts(type,id){D.accounts=D.accounts.filter(function(a){return !(a.type===type&&a.who===id)})}
function delForm(){
 var v=S.view,id=v.id;
 if(v.name==='parentForm'){delete D.parents[id];Object.keys(D.kids).forEach(function(k){if(D.kids[k].parent===id)D.kids[k].parent=null});dropAccts('parent',id)}
 if(v.name==='kidForm'){var p=D.kids[id].parent;delete D.kids[id];syncChild(p);dropAccts('kid',id)}
 if(v.name==='actForm'){delete D.acts[id];Object.keys(D.kids).forEach(function(k){D.kids[k].acts=D.kids[k].acts.filter(function(a){return a!==id})})}
 if(v.name==='accForm'){D.accounts=D.accounts.filter(function(a){return a.id!==id})}
 popView();toast('נמחק.');
}
/* ================= Ridi chat (rule based, demo) ================= */
function reducedMotion(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function newChat(){return {msgs:[],draft:''}}
function botSay(text,items){S.chat.msgs.push({from:'bot',text:text,items:items||[]})}
function myRidesAnswer(kid,t){
 if(!kid){botSay('אין ילד משויך לחשבון.');return}
 var dir=/מחזיר|חזור|חזרה/.test(t)?'from':/מביא|הלוך/.test(t)?'to':null,self=kind()==='kid';
 var l=kidRides(kid.id).filter(function(r){return r.date>=dstr(now())&&(!dir||r.dir===dir)&&r.status!=='completed'});
 if(!l.length){botSay('אין כרגע הסעת '+(dir?dirName(dir)+' ':'')+'מאושרת '+(self?'עבורך':'ל'+first(kid.name))+'.'+(kind()==='parent'?' אפשר לבקש ב"ניהול הסעות", בלשונית "להצטרף להסעה".':''));return}
 botSay(self?'אלה ההסעות המאושרות שלך:':'אלה ההסעות המאושרות של '+first(kid.name)+':',l.slice(0,3).map(function(r){return {t:'ride',id:r.id,kid:kid.id}}));
}
function chatAsk(t){
 t=t.trim();if(!t)return;
 S.chat.msgs.push({from:'me',text:t});
 var k=kind(),u=me(),kid=kidOf(u),p=parseText(t);
 if(k==='kid'){
  if(/פתח|בקש|תזמין/.test(t)){botSay('הורה פותח הסעות ושולח בקשות. אני יכול להגיד לך מי לוקח אותך ומי מחזיר אותך.');return}
  if(/מי (לוקח|מסיע|מחזיר|מביא)|היום|מתי|הסעה/.test(t))return myRidesAnswer(D.kids[S.role]||D.kids.noam,t);
  botSay('אני יכול לענות רק על ההסעות שלך, למשל "מי לוקח אותי היום?".');return;
 }
 if(k==='admin'){
  if(/כמה/.test(t)&&/ילדים/.test(t)){var n=Object.keys(D.kids).filter(function(x){return !p.act||D.kids[x].acts.indexOf(p.act)>=0}).length;botSay('רשומים '+n+' ילדים'+(p.act?' ל'+act(p.act).full:'')+'.');return}
  if(/כמה/.test(t)&&/הורים/.test(t)){botSay('רשומים '+Object.keys(D.parents).length+' הורים.');return}
  if(/הוסף חוג|חוג חדש/.test(t)){
   var nm=(t.match(/חוג\s+([^\s,]+)/)||[])[1],dm=t.match(/(?:יום\s|ב)(ראשון|שני|שלישי|רביעי|חמישי|שישי)/);
   if(!nm||nm==='חדש'){botSay('איך קוראים לחוג, ובאיזה יום הוא מתקיים?');return}
   botSay('פתחתי טיוטה. שום דבר לא נשמר לפני שתאשרו במסך החוג.',[{t:'link',a:'chatAct',l:'לטיוטת החוג "'+nm+'"',d:{name:nm,day:dm?dm[1]:'שני'}}]);return;
  }
  if(/הודעה/.test(t)){botSay('פתחתי טיוטה. שום דבר לא נשלח לפני אישור שלכם.',[{t:'link',a:'chatAnn',l:'לטיוטת ההודעה',d:{aud:p.act||'all'}}]);return}
  botSay('אפשר לשאול למשל "כמה ילדים רשומים לכדורסל?" או לבקש "הוסף חוג שחייה ביום רביעי".');return;
 }
 var other=Object.keys(D.kids).filter(function(x){return (!kid||x!==kid.id)&&t.indexOf(first(D.kids[x].name))>=0})[0];
 if(other){botSay('אין לי הרשאה להציג מידע על ילדים אחרים. אפשר לשאול על הילד שלכם.');return}
 if(/מי (מחזיר|לוקח|מסיע|מביא)/.test(t))return myRidesAnswer(kid,t);
 if(/למה/.test(t)){
  var m0=kid?matches(u,kid)[0]:null;
  botSay(m0?whyMatch(m0)+' אני רק מציע. הבקשה נשלחת רק כשאתם לוחצים.':'אין כרגע הסעה להסביר. כשתיפתח הסעה שמתאימה, אסביר למה.');return;
 }
 if(/מצא|חפש|חיפוש|להצטרף/.test(t)&&/הסעה|נסיעה|הסעות/.test(t)){
  if(!kid){botSay('אין ילד משויך לחשבון.');return}
  var ms=matches(u,kid);
  if(!ms.length){botSay('לא מצאתי הסעה פנויה שמתאימה. כשתיפתח הסעה חדשה היא תופיע ב"ניהול הסעות", בלשונית "להצטרף להסעה".');return}
  botSay('מצאתי '+ms.length+(ms.length===1?' אפשרות':' אפשרויות')+'. הבחירה שולחת רק בקשה, והמסיע הוא שמאשר.',ms.slice(0,3).map(function(m){var both=!!(sideRide(m.to)&&sideRide(m.from));return {t:'join',act:m.act,date:m.date,ok:both,kid:kid.id,to:(sideRide(m.to)||{}).id,from:(sideRide(m.from)||{}).id,why:!sideRide(m.to)?'ממתינים להסעת הלוך':'ממתינים להסעת חזור'}}));return;
 }
 if(/פתח|פותח|אני מסיע|נוסע/.test(t)){
  if(!u.drive){botSay('רק הורה שמנהל החוג אישר להסיע יכול לפתוח הסעה.');return}
  S.open=initOpen();S.open.text=t;
  ['act','dir','date','time','area','seats'].forEach(function(f){if(p[f]){S.open[f]=p[f];S.open.found.push(f)}});
  var e=openErrs(S.open);
  S.open.said=S.open.found.length?(e.length?'הבנתי חלק מהפרטים. '+(/^חסר: /.test(e[0])?'חסר לי '+e[0].replace('חסר: ','')+'.':e[0]):'הבנתי. בדקו את הפרטים ואשרו.'):'';
  botSay(e.length?'הכנתי חלק מהפרטים. אפשר להשלים את השאר במסך פתיחת ההסעה. שום דבר לא נשמר עד שתאשרו.':'הכנתי טיוטה. בדקו ואשרו במסך פתיחת ההסעה. שום דבר לא נשמר עד שתאשרו.',[{t:'link',a:'chatNewRide',l:'למסך פתיחת הסעה'}]);return;
 }
 botSay('אני יכול לעזור לחפש הסעה, להסביר למה היא מתאימה, לענות "מי מחזיר את הילד?" ולהכין טיוטה של הסעה חדשה.');
}
/* an approved ride inside the chat: the class, when, who drives, where, and for whom */
function chatRide(it){
 var r=ride(it.id),a=act(r.act),d=D.parents[r.driver],kid=D.kids[it.kid],to=r.dir==='to',st=rstat(r);
 return '<article class="card"><div class="act-hd"><div class="actic">'+ic(a.icon,26)+'</div><div class="grow"><h3 class="t4">'+esc(a.full)+'</h3><div class="cap mut">'+wd(r.date)+'</div></div>'+DirChip(r.dir)+'</div>'+
  '<div class="row g3">'+Avatar(d.name,to?'sky':'peach',40,d.name)+'<div class="grow"><div class="bs">מסיע: '+esc(d.name)+'</div><div class="cap mut">'+(to?'שעה '+r.time+' · איסוף משוער '+etaOf(r):'יציאה מהחוג '+r.time)+'</div></div></div>'+
  '<div class="cap mut addr">'+ic('pin',14)+'<span>'+(to?'אזור איסוף':'אזור הורדה')+': '+esc(r.area)+'</span></div>'+AddrLine('כתובת החוג',a)+
  '<div class="row g2 wrap">'+StatusChip('approved')+(st==='open'||st==='full'?'':rideChip(r))+(kid&&kind()!=='kid'?'<span class="cap mut">עבור '+esc(first(kid.name))+'</span>':'')+'</div></article>';
}
function chatItem(it){
 if(it.t==='ride')return chatRide(it);
 if(it.t==='join'){var a=act(it.act);return '<div class="card"><div class="act-hd"><div class="actic">'+ic(a.icon,26)+'</div><div class="grow"><h3 class="t4">'+esc(a.full)+'</h3><div class="cap mut">'+wd(it.date)+(D.kids[it.kid]?' · '+esc(first(D.kids[it.kid].name)):'')+'</div></div></div>'+AddrLine('כתובת החוג',a)+'<div class="rows">'+RideRow(it.to?ride(it.to):null,{dir:'to'})+RideRow(it.from?ride(it.from):null,{dir:'from'})+'</div>'+(it.ok?Btn('להצטרף לנסיעה',{sm:true,a:'chatJoin',d:{act:it.act,date:it.date}}):Btn(it.why,{sm:true,dis:true}))+'</div>'}
 if(it.t==='link')return Btn(it.l,{v:'secondary',sm:true,a:it.a,d:it.d});
 return '';
}
function chatModal(){
 var h='<div class="chat-hd"><span class="rd">'+Ridi(40,'center')+'</span><div class="grow"><h2 class="t3">רידי</h2><div class="cap mut">מציע ומסביר. לא שומר בלי אישור שלך.</div></div><button type="button" class="circ" data-a="closeModal" aria-label="סגירה" style="background:var(--none-bg)">'+ic('x',22)+'</button></div>';
 h+='<div class="msgs" id="msgs" aria-live="polite"><div class="msg bot">'+ic('sparkle',18)+'<span>היי אני רידי, סוכן ה-AI החכם שלך.<br>איך אוכל לעזור?</span></div>';
 S.chat.msgs.forEach(function(m){
  if(m.from==='me')h+='<div class="msg me">'+esc(m.text)+'</div>';
  else{h+='<div class="msg bot">'+ic('sparkle',18)+'<span>'+esc(m.text)+'</span></div>';if(m.items.length)h+='<div class="items">'+m.items.map(chatItem).join('')+'</div>'}
 });
 h+='</div>';
 h+='<form class="composer" data-submit="chat"><input id="chatIn" class="in" autocomplete="off" placeholder="כתבו לרידי" aria-label="הודעה לרידי" value="'+esc(S.chat.draft)+'"><button type="submit" class="send" aria-label="שליחה">'+ic('send',22)+'</button></form>';
 return '<div class="modal" data-a="closeModal" data-bg="1"><div class="dialog chat" role="dialog" aria-modal="true" aria-label="שיחה עם רידי">'+h+'</div></div>';
}
/* ================= dialogs ================= */
function modalHtml(){
 var m=S.modal;if(!m)return '';
 if(m.t==='chat')return chatModal();
 if(m.t==='plus'){var opt=function(a,i,t,c,d){return '<button type="button" class="opt"'+da(a,d)+'><span class="actic">'+ic(i,26)+'</span><span class="grow"><span class="bs">'+t+'</span><span class="cap mut">'+c+'</span></span></button>'};
  return '<div class="modal" data-a="closeModal" data-bg="1"><div class="dialog" role="dialog" aria-modal="true" aria-label="הוספה"><h2 class="t2">מה תרצו להוסיף?</h2><div class="opts">'+(isAdmin()?opt('admOpen','users','הוספת הורה','שם, טלפון, שכונה והרשאת הסעה',{v:'parentForm',id:''})+opt('admOpen','user','הוספת ילד','שיוך להורה ולחוגים',{v:'kidForm',id:''})+opt('admOpen','ball','הוספת חוג','ימים, שעות ומקום',{v:'actForm',id:''})+opt('annOpen','mega','פרסום התראה','הודעה לכל ההורים או להורי חוג'):'')+opt('writeMsg','edit','כתיבת הודעה',isAdmin()?'פרסום הודעה בלוח ההודעות השיתופי, בשם מנהל החוג':'פרסום הודעה בלוח ההודעות השיתופי')+opt('newRide','car','פתיחת הסעה',isAdmin()?'בשם מסיע שתבחרו':'ספרו לרידי מתי ולאן נוסעים')+'</div>'+Btn('ביטול',{v:'secondary',a:'closeModal'})+'</div></div>'}
 var wrap=function(i){return '<div class="modal" data-a="closeModal" data-bg="1"><div class="dialog" role="dialog" aria-modal="true">'+i+'</div></div>'};
 if(m.t==='cancel')return wrap('<div class="icbig no">'+ic('x',28)+'</div><h2 class="t2">לבטל את ההסעה?</h2><p class="bsm mut">הביטול ישחרר את המקומות ויבטל גם את האישור הזמני של הילדים בכיוון השני.</p><div class="btns">'+Btn('חזרה',{v:'secondary',a:'closeModal'})+Btn('ביטול ההסעה',{v:'danger',a:'doCancel',d:{id:m.id}})+'</div>');
 if(m.t==='del'){var di=delInfo();return wrap('<div class="icbig no">'+ic('trash',28)+'</div><h2 class="t2">למחוק את '+esc(di.name)+'?</h2><p class="bsm mut">'+esc(di.text)+'</p><div class="btns">'+Btn('חזרה',{v:'secondary',a:'closeModal'})+Btn('מחיקה',{v:'danger',a:'doDel'})+'</div>')}
 if(m.t==='finish')return wrap('<div class="icbig out">'+ic('flag',28)+'</div><h2 class="t2">לסיים את ההסעה?</h2><p class="bsm mut">דיווח הסיום יישמר והורים רלוונטיים יקבלו הודעה. הוא לא מאשר הגעה של ילדים, ואי אפשר לדווח שוב.</p><div class="btns">'+Btn('חזרה',{v:'secondary',a:'closeModal'})+Btn('סיימתי',{a:'doFinish',d:{id:m.id}})+'</div>');
 if(m.t==='ann'){var n=audCount(S.form.aud);return wrap('<div class="icbig out">'+ic('mega',28)+'</div><h2 class="t2">'+(m.mode==='now'?'לשלוח את ההתראה עכשיו?':'לתזמן את ההתראה?')+'</h2><p class="bsm mut">"'+esc(S.form.title)+'" תישלח ל-'+n+' הורים'+(m.mode==='sched'?' ב-'+esc(fd(S.form.date))+' ב-'+esc(S.form.time):'')+'.</p><div class="btns">'+Btn('חזרה',{v:'secondary',a:'closeModal'})+Btn(m.mode==='now'?'שליחה':'תזמון',{a:'annDo',d:{v:m.mode}})+'</div>')}
 if(m.t==='demo'){
  var th=[['auto','אוטומטי'],['light','בהיר'],['dark','כהה']];
  return wrap('<h2 class="t2">מצב הדגמה</h2><p class="bsm mut">כאן מחליפים משתמש ושעון כדי לנסות את כל המסכים.</p>'+
   '<div class="field"><label for="selRole">'+ic('user')+'משתמש</label><select id="selRole" class="in"><option value="">מסך פתיחה</option>'+roleList().map(function(r){return '<option value="'+r.k+'" '+(S.role===r.k?'selected':'')+'>'+r.name+' · '+r.sub+'</option>'}).join('')+'</select></div>'+
   (FULL?'<div class="field"><span class="lbl2">'+ic('user')+'תצוגה של עודד</span><div class="seg">'+VIEWS.map(function(t){return '<button type="button" aria-pressed="'+(S.role===t[0])+'"'+da('login',{k:t[0]})+'>'+t[1]+'</button>'}).join('')+'</div><p class="cap mut">עודד הוא הורה מסיע מורשה עם ילד בכל החוגים. כאן עוברים למסך המנהל או למסך הילד שלו.</p></div>':'')+
   '<div class="field"><label for="selClock">'+ic('clock')+'שעון ההדגמה</label><select id="selClock" class="in">'+CLOCKS.map(function(c){return '<option value="'+c.k+'" '+(S.clock===c.k?'selected':'')+'>'+c.label+'</option>'}).join('')+'</select></div>'+
   '<div class="field"><span class="lbl2">מראה</span><div class="seg">'+th.map(function(t){return '<button type="button" aria-pressed="'+(S.theme===t[0])+'"'+da('theme',{v:t[0]})+'>'+t[1]+'</button>'}).join('')+'</div></div>'+
   '<div class="field"><span class="lbl2">'+ic('sparkle')+'תנועה של רידי</span><div class="seg"><button type="button" aria-pressed="'+(S.motion==='auto')+'"'+da('motion',{v:'auto'})+'>לפי המכשיר</button><button type="button" aria-pressed="'+(S.motion==='on')+'"'+da('motion',{v:'on'})+'>תמיד</button></div><p class="cap mut">'+(reducedMotion()?'המכשיר שלך מבקש להפחית תנועה, ולכן ב"לפי המכשיר" רידי לא זז. בחר "תמיד" כדי לראות אותו מתנדנד.':'המכשיר לא מבקש להפחית תנועה, אז רידי אמור לזוז כל 2 שניות.')+'</p></div>'+
   Btn('איפוס נתוני הדמה',{v:'danger',sm:true,a:'resetDemo'})+Btn('סגירה',{a:'closeModal'})+'<p class="cap mut" style="text-align:center">גרסה 1020.10 · גרסת בדיקה'+(LIVE?' · מצב היום ומחר':'')+(SUPER?' · משתמש-על':FULL?' · גישה מלאה':'')+' · רידי: תנועה לפי המכשיר או תמיד</p>');
 }
 return '';
}
/* ================= render ================= */
function viewRouter(){
 var v=S.view;
 switch(v.name){
  case 'join':return viewJoin();case 'detail':return viewDetail();case 'new':return viewNewRide();case 'notifs':return viewNotifs();case 'admTalk':return viewAdmTalk();
  case 'ann':return viewAnn();case 'parentForm':return viewParentForm();case 'kidForm':return viewKidForm();case 'actForm':return viewActForm();case 'admProfile':return viewAdmProfile();case 'data':return viewData();case 'dataList':return viewDataList();case 'accForm':return viewAccForm();case 'rideForm':return viewRideForm();case 'import':return viewImport();
 }
 return '';
}
function tabRouter(){
 if(isAdmin())return viewAdmin();
 if(isKid())return viewChild();
 if(S.tab==='rides')return viewRides();
 if(S.tab==='profile')return viewProfile();
 return viewHome();
}
function render(){
 applyTheme();
 var inner=!S.role?viewWelcome():S.view?viewRouter():tabRouter(),wide=false;
 var sig=S.role+'|'+(S.view?S.view.name+(S.view.id||''):S.tab+(isAdmin()?S.admTab:''));
 root.innerHTML='<div class="app'+(wide?' wide':'')+'">'+inner+'</div>'+modalHtml();
 var scr=root.querySelector('.screen'),meta=document.getElementById('themeColor');
 if(meta){var rl=scr?scr.getAttribute('data-role'):null,v=rl?getComputedStyle(document.documentElement).getPropertyValue(TINT[rl]).trim():getComputedStyle(document.documentElement).getPropertyValue('--ground').trim();if(v)meta.setAttribute('content',v)}
 if(sig!==S.sig){S.sig=sig;window.scrollTo(0,0)}
 if(S.flashRide){
  var fr=root.querySelector('[data-ride="'+String(S.flashRide).replace(/"/g,'')+'"]');S.flashRide=null;
  if(fr){fr.scrollIntoView({block:'center'});fr.classList.add('flash');setTimeout(function(){fr.classList.remove('flash')},2000)}
 }
 if(S.flash){
  var fc=root.querySelector('[data-card="'+S.flash.replace(/"/g,'')+'"]');S.flash=null;
  if(fc){fc.scrollIntoView({block:'center'});fc.classList.add('flash');setTimeout(function(){fc.classList.remove('flash')},2000)}
 }
 if(S.focusTalk){S.focusTalk=false;var ti=document.getElementById('talkIn');if(ti){ti.scrollIntoView({block:'center'});ti.focus()}}
 if(S.modal&&S.modal.t==='chat'){var mb=document.getElementById('msgs');if(mb){var mine=mb.querySelectorAll('.msg.me'),q=mine[mine.length-1];mb.scrollTop=q?q.getBoundingClientRect().top-mb.getBoundingClientRect().top:mb.scrollHeight}if(S.focusChat){var ci=document.getElementById('chatIn');if(ci)ci.focus();S.focusChat=false}}
 save();
}
function refreshList(key){
 var box=document.getElementById('listbox');if(!box)return;
 box.innerHTML=listOf(key);
}
/* ================= events ================= */
var H={
 login:function(d){S.chat=newChat();S.role=d.k;S.kidSel='all';S.tab='home';S.homeTab='week';S.cards={};S.futWeeks=8;S.rideTab=null;S.admTab='dash';S.navStack=[];S.view=null;S.form=null;S.open=null;S.modal=null;render()},
 logout:function(){S.chat=newChat();S.role=null;S.kidSel='all';S.navStack=[];S.view=null;S.form=null;S.modal=null;render()},
 demo:function(){S.modal={t:'demo'};render()},
 chat:function(){S.modal={t:'chat'};HINT=false;try{localStorage.setItem('saferide-v1020-test-hint','1')}catch(e){}render()},
 chatJoin:function(d){S.modal=null;startJoin(d.act,d.date)},
 chatNewRide:function(){S.modal=null;go({name:'new'})},
 chatAnn:function(d){S.modal=null;S.form=annInit();S.form.aud=d.aud;S.annTab='new';go({name:'ann'})},
 chatAct:function(d){S.modal=null;openForm('actForm',null);S.form.name=d.name;S.form.days=[d.day];render()},
 theme:function(d){S.theme=d.v;render()},
 motion:function(d){S.motion=d.v;render()},
 resetDemo:function(){S.chat=newChat();D=seed();S.clock='a';S.view=null;S.form=null;S.open=null;S.modal=null;S.tab='home';S.homeTab='week';S.cards={};S.futWeeks=8;S.rideTab=null;S.admTab='dash';S.navStack=[];render();toast('נתוני הדמה אופסו.')},
 tab:function(d){S.tab=d.v;S.view=null;S.form=null;render()},
 goHome:function(){S.navStack=[];S.tab='home';S.view=null;S.form=null;S.errs={};S.modal=null;render()},
 back:function(){S.modal=null;popView();render()},
 kidSel:function(d){S.kidSel=d.v||'all';render()},
 homeTab:function(d){S.tab='home';S.homeTab=d.v==='future'?'future':'week';S.view=null;render()},
 moreWeeks:function(){S.futWeeks+=4;render()},
 toggleCard:function(d,el){
  var open=el.getAttribute('aria-expanded')!=='true',card=el.closest('.card'),w=card&&card.querySelector('.cwrap');
  S.cards[d.key]=open;el.setAttribute('aria-expanded',open);el.setAttribute('aria-label',togLabel(d.name,d.date,open));
  if(w)w.classList.toggle('closed',!open);
 },

 notifTab:function(d){S.notifTab=d.v==='talk'?'talk':'alerts';render()},
 rideTab:function(d){S.tab='rides';S.rideTab=d.v==='join'?'join':'mine';S.view=null;render()},
 reqsTab:function(d){var r=ride(d.id);S.tab='rides';S.rideTab='mine';S.flashRide=d.id;S.view=null;render()},
 notifs:function(){go({name:'notifs'})},
 openJoin:function(d){startJoin(d.act,d.date,d.kid)},
 newReq:function(d){startJoin(d.act,d.date,d.kid)},
 pick:function(d){S.view.j[d.k]=d.id;render()},
 sendJoin:function(){sendJoin()},
 plus:function(){S.modal={t:'plus'};render()},
 writeMsg:function(){S.modal=null;S.notifTab='talk';S.focusTalk=true;if(isAdmin()){S.admTab='msgs';S.msgTab='talk';S.navStack=[];S.view=null;S.errs={};render()}else go({name:'notifs'})},
 newRide:function(){if(S.view&&S.view.name==='new'){S.modal=null;render();return}S.open=initOpen();if(isAdmin())admPush({name:'new'});else go({name:'new'})},
 openRideFor:function(d){S.open=initOpen();if(D.acts[d.act])S.open.act=d.act;if(d.kid)S.open.kid=d.kid;S.open.date=d.date;go({name:'new'})},
 oDir:function(d){S.open.dir=d.v;render()},
 seat:function(d){S.open.seats=Math.max(1,Math.min(8,S.open.seats+(+d.d)));render()},
 decode:function(){
  var o=S.open,p=parseText(o.text||'');o.found=[];
  ['act','dir','date','time','area','seats'].forEach(function(k){if(p[k]){o[k]=p[k];o.found.push(k)}});
  if(!o.found.length)o.said='לא זיהיתי פרטים בטקסט. נסו לכתוב חוג, יום, שעה וכיוון.';
  else{var e=openErrs(o);o.said=e.length?'הבנתי חלק מהפרטים. '+(/^חסר: /.test(e[0])?'חסר לי '+e[0].replace('חסר: ','')+'.':e[0]):'הבנתי. בדקו את הפרטים ואשרו.'}
  render();
 },
 saveRide:function(){var o=S.open;if(openErrs(o).length)return;var r=createRide(o);S.open=null;if(isAdmin()){popView();toast('ההסעה נפתחה בשם '+D.parents[r.driver].name+'.')}else{S.view={name:'detail',id:r.id};S.tab='rides';toast('ההסעה נפתחה ומופיעה בחיפוש של הורים אחרים.')}render()},
 rideDetail:function(d){go({name:'detail',id:d.id})},
 decide:function(d){decide(d.q,d.d,d.ok==='1');render()},
 askFinish:function(d){S.modal={t:'finish',id:d.id};render()},
 doFinish:function(d){var r=ride(d.id);if(r.status!=='completed'){r.status='completed';r.doneAt=now().toISOString();toast('דיווח הסיום נשמר. ההורים עודכנו.')}S.modal=null;render()},
 askCancel:function(d){S.modal={t:'cancel',id:d.id};render()},
 doCancel:function(d){cancelRide(ride(d.id));S.modal=null;if(isAdmin()){popView()}else{S.view=null;S.tab='rides';S.rideTab='mine'}toast('ההסעה בוטלה והמקומות שוחררו.');render()},
 closeModal:function(d,el,ev){if(el.dataset.bg&&ev.target!==el)return;S.modal=null;render()},
 guardArrive:function(d){var r=ride(d.id),k=D.kids[d.kid]||kidOf(me());if(!k||approvedKids(r).indexOf(k.id)<0)return;if(windowState(r)!=='open'){toast('אפשר לאשר משעת ההסעה ועד סוף היום.');return}r.arr[k.id]=r.arr[k.id]||{};if(!r.arr[k.id].guardian_at)r.arr[k.id].guardian_at=now().toISOString();toast('אישור ההגעה נשמר.');render()},
 kidArrive:function(d){var r=ride(d.id);if(approvedKids(r).indexOf(S.role)<0)return;if(windowState(r)!=='open'){toast('אפשר לאשר משעת ההסעה ועד סוף היום.');return}r.arr[S.role]=r.arr[S.role]||{};if(!r.arr[S.role].child_at)r.arr[S.role].child_at=now().toISOString();toast('אישור ההגעה נשמר.');render()},
 admTab:function(d){S.admTab=d.v;S.navStack=[];S.view=null;render()},
 annOpen:function(){S.form=annInit();S.annTab='new';admPush({name:'ann'})},
 msgsOpen:function(){S.admTab='msgs';S.msgTab='ann';S.navStack=[];S.view=null;render()},
 msgTab:function(d){S.msgTab=d.v;render()},
 parF:function(d){S.parF=d.v;render()},
 kidF:function(d){S.kidF=d.v;render()},
 admOpen:function(d){S.modal=null;openForm(d.v,d.id||null)},
 admProfile:function(){admPush({name:'admProfile'})},
 dataHome:function(){S.q.all='';admPush({name:'data'})},
 dataOpen:function(d){S.q[d.v]='';S.parF=d.f||'all';S.kidF='all';admPush({name:'dataList',cat:d.v})},
 dataImport:function(){S.imp={text:'',rows:null,stale:false};admPush({name:'import'})},
 admRideTab:function(d){S.admRideTab=d.v==='future'?'future':'week';render()},
 rideF:function(d){S.rideF=d.v;render()},
 admNewRide:function(){S.open=initOpen();admPush({name:'new'})},
 genPw:function(){S.form.pw=genPw();render()},
 setV:function(d){S.form[d.f]=d.v;render()},
 impCheck:function(){S.imp.rows=impParse(S.imp.text);S.imp.stale=false;render()},
 impSample:function(){S.imp.text=IMP_SAMPLE;S.imp.rows=null;S.imp.stale=false;render()},
 impClear:function(){S.imp={text:'',rows:null,stale:false};render()},
 impDo:function(){if(S.imp.stale||!S.imp.rows){H.impCheck();toast('הרשימה השתנתה. בדקו את התצוגה המקדימה ולחצו שוב.');return}doImport();render()},
 toggle:function(d){var l=S.form[d.f],i=l.indexOf(d.v);if(i>=0)l.splice(i,1);else l.push(d.v);delete S.errs[d.f];render()},
 setS:function(d){S.form[d.f]=d.v;delete S.errs[d.f];render()},
 setF:function(d){S.form[d.f]=d.v==='1';render()},
 formSave:function(){saveForm()},
 formDel:function(){var g=delGuard();if(g){toast(g);return}S.modal={t:'del'};render()},
 doDel:function(){S.modal=null;delForm();render()},
 annEdit:function(d){var a=D.ann.filter(function(x){return x.id===d.id})[0];if(!a)return;S.form={title:a.title,aud:a.aud,body:a.body,date:a.at?a.at.slice(0,10):'',time:a.at?a.at.slice(11,16):'',editId:a.id};S.errs={};admPush({name:'ann'})},
 annSave:function(){
  var f=S.form,a=D.ann.filter(function(x){return x.id===f.editId})[0],e={};
  if(!a)return;
  if(!f.title.trim())e.title='חסר: כותרת';if(!f.body.trim())e.body='חסר: תוכן ההתראה';
  if(a.status!=='sent'){if(!f.date)e.date='חסר: תאריך';if(!f.time)e.time='חסר: שעה';if(f.date&&f.time&&new Date(f.date+'T'+f.time)<=now())e.date='מועד התזמון כבר עבר'}
  if(Object.keys(e).length){S.errs=e;render();return}
  a.title=f.title.trim();a.body=f.body.trim();a.aud=f.aud;
  if(a.status!=='sent'){a.at=f.date+'T'+f.time;a.when=fd(f.date)+' '+f.time}
  popView();S.form=annInit();S.admTab='msgs';S.msgTab='ann';toast('ההתראה עודכנה.');render();
 },
 annTabSet:function(d){S.annTab=d.v;render()},
 annAsk:function(d){
  var f=S.form,e={};
  if(!f.title.trim())e.title='חסר: כותרת';if(!f.body.trim())e.body='חסר: תוכן ההתראה';
  if(d.v==='sched'){if(!f.date)e.date='חסר: תאריך';if(!f.time)e.time='חסר: שעה';if(f.date&&f.time&&new Date(f.date+'T'+f.time)<=now())e.date='מועד התזמון כבר עבר'}
  if(Object.keys(e).length){S.errs=e;render();return}
  S.errs={};S.modal={t:'ann',mode:d.v};render();
 },
 annDo:function(d){
  var f=S.form,n=now(),ex=f.editId?D.ann.filter(function(x){return x.id===f.editId})[0]:null;
  if(ex){ex.title=f.title.trim();ex.body=f.body.trim();ex.aud=f.aud;ex.status='sent';ex.when=fd(dstr(n));delete ex.at}
  else{D.seq++;D.ann.push({id:'n'+D.seq,title:f.title.trim(),body:f.body.trim(),aud:f.aud,status:d.v==='now'?'sent':'sched',when:d.v==='now'?fd(dstr(n)):fd(f.date)+' '+f.time,at:d.v==='now'?'':f.date+'T'+f.time})}
  S.modal=null;popView();S.form=annInit();S.admTab='msgs';S.msgTab='ann';toast(d.v==='now'?'ההתראה נשלחה.':'ההתראה תוזמנה.');render();
 }
};
document.addEventListener('click',function(e){
 var el=e.target.closest('[data-a]');if(!el||el.disabled)return;
 var f=H[el.dataset.a];if(f)f(el.dataset,el,e);
});
document.addEventListener('submit',function(e){
 var f=e.target;

 if(f.dataset&&f.dataset.submit==='talk'){e.preventDefault();sendTalk();return}
 if(f.dataset&&f.dataset.submit==='chat'){e.preventDefault();var i=document.getElementById('chatIn');var t=i?i.value:'';S.chat.draft='';chatAsk(t);S.focusChat=true;render()}
});
document.addEventListener('input',function(e){
 var t=e.target;
 if(t.id==='chatIn'){S.chat.draft=t.value;return}
 if(t.id==='talkIn'){S.talkDraft=t.value;return}
 if(t.dataset.imp&&S.imp){S.imp.text=t.value;S.imp.stale=true;return}
 if(t.dataset.search){S.q[t.dataset.search]=t.value;refreshList(t.dataset.search);return}
 if(t.dataset.ot&&S.open){S.open.text=t.value;return}
 if(t.dataset.f&&S.form){S.form[t.dataset.f]=t.value;if(S.errs[t.dataset.f])delete S.errs[t.dataset.f]}
});
document.addEventListener('change',function(e){
 var t=e.target;
 if(t.id==='selRole'){S.chat=newChat();S.modal=null;if(!t.value){S.role=null}else{S.role=t.value;S.tab='home';S.homeTab='week';S.cards={};S.futWeeks=8;S.rideTab=null;S.admTab='dash'}S.navStack=[];S.view=null;S.form=null;S.open=null;render();return}
 if(t.id==='talkAct'){S.talkAct=t.value;return}
 if(t.id==='selClock'){S.clock=t.value;render();return}
 if(t.dataset.o&&S.open){S.open[t.dataset.o]=t.value;render();return}
 if(t.dataset.f&&S.form){S.form[t.dataset.f]=t.value}
});
if(window.matchMedia){try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(S.theme==='auto')render()})}catch(e){}}
render();
})();
