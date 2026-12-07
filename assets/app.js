var WA="77071060506",S=SND,ringT=null;
window.ambient=function(A,out){[110,138.6,164.8,207.7].forEach(function(f,i){var o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type="sine";o.frequency.value=f;g.gain.value=.014;l.frequency.value=.07+i*.04;lg.gain.value=.012;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(out);o.start();l.start()})};
/* rift canvas: swirling portal particles */
var cv=$("#rift"),cx=cv.getContext("2d"),P=[],W,H,calm=0;function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener("resize",rs);
for(var i=0;i<160;i++)P.push({a:Math.random()*6.28,r:40+Math.random()*Math.max(innerWidth,innerHeight)*.6,s:.001+Math.random()*.004,z:Math.random()});
(function d(){cx.fillStyle="rgba(10,7,22,.25)";cx.fillRect(0,0,W,H);var x0=W*.5,y0=H*.45;var g=cx.createRadialGradient(x0,y0,0,x0,y0,Math.min(W,H)*.5);g.addColorStop(0,"rgba(155,92,255,"+(.10+calm*.15)+")");g.addColorStop(1,"rgba(10,7,22,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);
 P.forEach(function(p){p.a+=p.s*(1+calm*3);p.r-=.15*(1+calm*4);if(p.r<20)p.r=Math.max(W,H)*.6;var x=x0+Math.cos(p.a)*p.r,y=y0+Math.sin(p.a)*p.r*.55;cx.fillStyle=p.z>.5?"rgba(62,224,255,.7)":"rgba(155,92,255,.8)";cx.fillRect(x,y,1.6+p.z*1.6,1.6+p.z*1.6)});requestAnimationFrame(d)})();
/* incoming call */
function ring(){if(!S.on)return;[0,.2].forEach(function(t){S.tone(880,.15,"sine",.08,t);S.tone(660,.15,"sine",.07,t+.08)})}
ringT=setInterval(ring,1600);
var st=100;function stress(to){var b=$("#stress");var iv=setInterval(function(){st+=(to<st?-4:4);if((to<st)==false&&Math.abs(st-to)<5)st=to;if(Math.abs(st-to)<4)st=to;b.textContent=st+"%";if(st==to){clearInterval(iv);b.classList.toggle("zero",to==0)}},30)}
$("#dec").onclick=function(){clearInterval(ringT);$("#incoming").innerHTML='<p class="lbl">'+T("вызов отклонён","қоңырау қабылданбады")+'</p><div class="ava">😌</div><h2>'+T("Стресс: 0%","Стресс: 0%")+'</h2><p class="sub">'+T("Добро пожаловать в RIFT","RIFT-ке қош келдің")+'</p>';stress(0);calm=1;S.tone(300,.2,"sine",.08);[0,4,7,11].forEach(function(n,i){S.tone(392*Math.pow(2,n/12),.8,"sine",.06,.2+i*.12)})};
var lines=[["Алло, ты где?","Алло, қайдасың?"],["Приходите в RIFT PARK поиграть, отдохнуть и приятно провести время с семьёй или друзьями 🎮💜","RIFT PARK-қа ойнауға, демалуға, отбасыңмен не достарыңмен уақыт өткізуге келіңдер 🎮💜"],["Каждый день с 10:00 до 22:00. Atakent Mall, 2-й этаж.","Күн сайын 10:00–22:00. Atakent Mall, 2-қабат."],["…и пока не дошло до танцев 😅","…билеуге жетпей тұрып 😅"]];
$("#acc").onclick=function(){clearInterval(ringT);$("#phone").classList.add("talking");var s=0;var tm=setInterval(function(){s++;$("#tm").textContent="00:"+String(s).padStart(2,"0")},1000);$("#end")._tm=tm;var b=$("#bubble");b.innerHTML="";
 lines.forEach(function(l,i){setTimeout(function(){var p=document.createElement("p");p.textContent=T(l[0],l[1]);b.appendChild(p);if(S.on){for(var k=0;k<6;k++)S.tone(220+Math.random()*180,.07,"square",.025,k*.08)}},700+i*1700)});stress(40)};
$("#end").onclick=function(){clearInterval(this._tm);$("#phone").classList.remove("talking");$("#incoming").innerHTML='<p class="lbl">'+T("вызов завершён","қоңырау аяқталды")+'</p><div class="ava">💜</div><h2>RIFT</h2><p class="sub">Atakent Mall · 2</p>';stress(0);calm=1};
/* booking */
$("#n").oninput=function(){$("#nv").textContent=this.value};$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хотим отметить день рождения в RIFT PARK 🥳","Именинник: "+($("#nm").value||"—"),"Дата: "+($("#d").value||"—"),"Гостей: "+$("#n").value,"Расскажите, пожалуйста, о праздничных пакетах 💜"]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
