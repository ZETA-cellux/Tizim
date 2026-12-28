const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>(n<0?'−$':'$')+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2});
const col=n=>n>0?'up':n<0?'dn':'';
const T=(d,v,i,tf,e,sl,tp,lot,side,p,why,exit,note)=>({d,v,i,tf,e,sl,tp,lot,side,p,why,exit,note});
let S={dep:10000,trades:[
T('2026-01-02','13:45','XAUUSD','M15',4850.12,4845.12,4860.12,.2,'Buy',162,'M15 da yutib yuborish','TP ni urdi','Barcha qoidalarga amal qildim, shu tartibni keyingi bitimlarda ham saqlayman.'),
T('2026-01-02','14:30','EURUSD','M30',1.17525,1.17425,1.17725,.1,'Buy',-80,'M30 da harami','SL ni urdi','Tasdiqni kutmasdan kirdim, keyingi safar barcha shartlar bajarilishini kutaman.'),
T('2026-01-02','18:25','XAUUSD','M15',4865.46,4870.46,4855.46,.2,'Sell',160,'M15 da harami','TP ni urdi','Kirish va chiqish rejasi to‘g‘ri bajarildi, shu intizomni saqlash kerak.'),
T('2026-01-02','20:06','XAUUSD','M15',4872.58,4867.58,4882.58,.2,'Buy',-80,'M30 da yutib yuborish','SL ni urdi','Bozorning umumiy yo‘nalishini yetarlicha tekshirmadim, kirishdan oldin yuqori timeframe’ni ham tahlil qilaman.')],
ck:{0:1,1:1,2:1,3:1,15:1,16:1},r:{total:300,n:6,rr:3,m:2,from:3,one:37.5,sl:17,pt:10}};
try{Object.assign(S,JSON.parse(localStorage.getItem('jurnal'))||{})}catch(e){}
const save=()=>{try{localStorage.setItem('jurnal',JSON.stringify(S))}catch(e){}};
let Y=2026,M=0,ed=null;
S.lim=S.lim||[[-15,40],[-6,10],[-3,4],[-.8,1.5]];
S.trades.forEach(t=>{if(t.r===undefined&&t.d==='2026-01-02')t.r=.8});
const months='Yanvar Fevral Mart Aprel May Iyun Iyul Avgust Sentabr Oktabr Noyabr Dekabr'.split(' ');
const sum=a=>a.reduce((s,t)=>s+t.p,0);
const card=(l,v,c='')=>`<div class="box"><div class="mut">${l}</div><div class="big ${c}">${v}</div></div>`;
const table=(h,rows)=>`<div class="scroll"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const inMonth=()=>S.trades.filter(t=>t.d.startsWith(Y+'-'+String(M+1).padStart(2,'0')));
const monthBar=()=>`<p><button data-mv="-1" aria-label="Oldingi oy">‹</button> <b>${months[M]} ${Y}</b> <button data-mv="1" aria-label="Keyingi oy">›</button></p>`;

const pages={
statistika:['Statistika',()=>{
 const p=sum(S.trades),wins=S.trades.filter(t=>t.p>0).length,pad=n=>String(n).padStart(2,'0');
 const cals=months.map((name,m)=>{const key=Y+'-'+pad(m+1),list=S.trades.filter(t=>t.d.startsWith(key)),first=(new Date(Y,m,1).getDay()+6)%7,len=new Date(Y,m+1,0).getDate();
  let c='Du Se Cho Pa Ju Sha Ya'.split(' ').map(d=>`<b>${d}</b>`).join('');
  for(let k=0;k<Math.ceil((first+len)/7)*7;k++){const d=new Date(Y,m,k-first+1),a=d.getMonth()===m?list.filter(t=>+t.d.slice(8)===d.getDate()):[],v=sum(a);
   c+=`<div class="day ${d.getMonth()!==m?'out':a.length?(v<0?'bad':'good'):''}">${d.getDate()}${a.length?`<div class="${col(v)}"><b>${money(v)}</b><br>${a.length} bitim</div>`:''}</div>`}
  const v=sum(list);return `<section class="box"><h2>${name+' '+Y}</h2><p class="${col(v)}"><b>${money(v)}</b>, <span>${list.length} bitim</span></p><div class="cal">${c}</div></section>`}).join('');
 return `<div class="grid">${card('Balans',money(S.dep))}${card('Equity',money(S.dep+p))}${card('PnL $',money(p),col(p))}${card('PnL %',(p/S.dep*100).toFixed(2)+'%',col(p))}${card('Yutuqli bitimlar',S.trades.length?Math.round(wins/S.trades.length*100)+'%':'—')}</div>
 <div class="grid"><label>Depozitni kiriting<input id="dep" type="number" value="${S.dep}"></label><label>Yilni kiriting<input id="year" type="number" value="${Y}"></label></div><br><div class="months">${cals}</div>`}],
jurnal:['Jurnal',()=>{
 const f=[['d','Sana','date'],['v','Vaqt','time'],['i','Instrument'],['tf','Timeframe','M1 M3 M5 M10 M15 M30 H1 H2 H4 H6 H8 H12 D W M'],['side','Order turi','Buy Sell BuyLimit SellLimit BuyStop SellStop'],['e','Entry','number'],['sl','SL','number'],['tp','TP','number'],['lot','Lot','number'],['r','Risk %','number'],['p','PnL, $','number'],['why','Nima asosida ochildi?'],['exit','Nima asosida yopildi?'],['note','Xato va xulosalar']];
 const list=inMonth().sort((a,b)=>(a.d+a.v).localeCompare(b.d+b.v)),p=sum(list);
 const wd=d=>'Yakshanba Dushanba Seshanba Chorshanba Payshanba Juma Shanba'.split(' ')[new Date(d+'T12:00').getDay()];
 return monthBar()+`<div class="grid">${card('Balans',money(S.dep))}${card('Bitim',list.length)}${card('PnL $',money(p),col(p))}${card('PnL %',(p/S.dep*100).toFixed(2)+'%',col(p))}</div><br>`+
 table(['№','Kun','Sana','Vaqt','Instrument','Timeframe','Order turi','Entry','SL','TP','Lot','Risk %','PnL, $','PnL %','Nima asosida ochildi?','Nima asosida yopildi?','Xato va xulosalar',''],list.map((t,n)=>{const r=t.r??'',x=S.trades.indexOf(t);return [n+1,wd(t.d),...[t.d,t.v,t.i,t.tf,t.side,t.e,t.sl,t.tp,t.lot].map(esc),`<span class="${r>5?'dn':''}">${esc(r)}</span>`,`<b class="${col(t.p)}">${money(t.p)}</b>`,(t.p/S.dep*100).toFixed(2)+'%',esc(t.why),esc(t.exit),esc(t.note),`<button data-edit="${x}">O‘zgartirish</button> <button data-del="${x}">O‘chirish</button>`]}))+
 `<h2>${ed===null?'Yangi bitim':'Bitimni o‘zgartirish'}</h2><div class="box grid">${f.map(([k,l,t='text'])=>{const v=esc(ed===null?'':S.trades[ed][k]??'');return `<label>${l}${t.includes(' ')?`<select id="f_${k}">${t.split(' ').map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`:`<input id="f_${k}" type="${t}" step="any" value="${v}">`}</label>`}).join('')}</div><p><button id="add">Bitimni saqlash</button> <span id="msg" class="dn"></span></p>`}],
risk:['Risk kalkulyatori',()=>{
 const inp=(k,l)=>`<label>${l}<input data-r="${k}" type="number" step="any" value="${S.r[k]}"></label>`;
 return `${logHtml()}
 <h2>Lot hisoblash</h2><div class="box grid">${inp('one','1 ta bitimga risk, $')}${inp('sl','SL, punkt')}<label>Instrument<select id="ins"><option value="">—</option>${[['XAUUSD',1],['EURUSD',10],['SP500',.1],['BTCUSD',.01]].map(([n,v])=>`<option value="${v}" ${S.r.pt===v?'selected':''}>${n}</option>`).join('')}</select></label>${inp('pt','1 punkt narxi, $')}</div><div id="r2"></div>
 <h2>Limitlar</h2>${table(['Davr','Risk %','Risk $','Foyda %','Foyda $'],['Oylik','Haftalik','Kunlik','Har bitim'].map((n,i)=>[n,...[0,1].flatMap(j=>[`<input class="lim" data-l="${i}" data-j="${j}" type="number" step="any" value="${S.lim[i][j]}">`,`<span id="l${i}${j}"></span>`])]))}`}],
cheklist:['Cheklist',()=>{
 const a=['Bozor holati tizimga mos','Muhim yangilik yo‘q','Asosiy yo‘nalish tasdiqlandi (o‘sish/tushish)','Narx bitim ochish zonasiga keldi','Entry signali tayyor (barcha kirish shartlari bajarildi)','SL va TP belgilandi (oldindan rejalashtirildi)','Bitim risk qoidalariga mos (risk va lot hisoblangan)','Psixologik holat yaxshi','Oldingi zararni qaytarib olishga urinmayapman','Bozordagi harakatni o‘tkazib yuborishdan qo‘rqmayapman','Oldingi foyda tufayli lot hajmini oshirganim yo‘q','G‘azab, eyforiya yoki kuchli charchoq holatida emasman','Qoidalar ikki marta buzilgach, savdo to‘xtatiladi','Kunlik limitga erishilgach, terminal yopiladi','Barcha qoidalar bajarildi'];
 const b=['Bitim jurnalga yozildi','Skrinshotlar saqlandi (oldingi va keyingi)','Qoidalarga amal qilindi','Xato va xulosalar qayd etildi'];
 const block=(h,l,o)=>{const n=l.filter((_,i)=>S.ck[i+o]).length;return `<div class="box"><h2 style="margin-top:0">${h}</h2>${n} / ${l.length}<progress value="${n}" max="${l.length}"></progress>${l.map((x,i)=>`<label class="ck"><input type="checkbox" data-ck="${i+o}" ${S.ck[i+o]?'checked':''}>${x}</label>`).join('')}</div>`};
 return `<p><button id="clear">Belgilarni tozalash</button></p>${block('Bitimdan oldin',a,0)}<br>${block('Bitimdan keyin',b,15)}`}],
tizim:['Tizim qo‘shish',()=>{
 const Q=[['Instrument','EURUSD, GOLD'],['Savdo vaqti','10:00 – 21:00'],['Timeframe','H4 – trend, H4/H1 – zona, M15/M30 – entry'],['Bozor holati','Trend'],['Trend filtri','MA200, maksimum va minimum'],['Muhim zonalar','A, V va nakopleniya zonalari'],['Entry','Yutib yuborish patterni'],['Entry tasdiqlovchilari','Xarami patterni ishtirok etsa, qo‘shimcha tasdiq bo‘ladi'],['Stop Loss','Maksimum / minimum'],['Take Profit','RR 1:2, maksimum / minimum'],['Risk management','Har bir bitimga balansning 0,8% risk. SL ursa, 3-bitimdan 2x risk. Maksimum 4 ta bitimga nisbatan'],['Bitimni boshqarish','Eng yaqin darajalarga kelsa, vaziyatga qarab Safe/B.U qilinishi mumkin. RR 1:2 ga ko‘proq urg‘u beriladi'],['Savdo qilinmaydigan holatlar','Kuchli yangiliklardan 30 daqiqa oldin va keyin, savdo vaqtidan tashqarida, kuchsiz tasdiqlar chiqsa'],['Kunlik limitlar','Maksimum −3% zarar va +4% foyda'],['Backtest','Amaliyotda sinalgan'],['Tizimni optimallashtirish','2 oy ketma-ket zararda chiqsa'],['Foydani yechish','Har oy oxirida foydaning 50–60%']];
 KEYS=Q.map(x=>x[0]);
 S.ans=S.ans||Q.map(([k,v],i)=>{const o=(S.q||[]).find(x=>x[0]===k)||(S.q&&S.q.length===Q.length&&S.q[i]);return o?o[1]:v});
 S.sharh=S.sharh??['Narx H4 da MA200 dan yuqorida bo‘lsa, Buy bitim qidiriladi.','Belgilangan vaqt oralig‘ida savdo qilinadi.','Narx H1 da Buy zonaga kelganda M15–M30 da yutib yuborish patterni kutiladi. SL pattern minimumiga, TP RR 1:2 yoki eng yaqin maksimumga qo‘yiladi.','Risk depozitning 0,8%.','Narx MA200 dan pastda bo‘lsa, Sell qidiriladi: shartlar Buy ning aksi.'].join('\n');
 return `<p class="mut">Matn ustiga bosib o‘zgartiring, o‘zgarishlar avtomatik saqlanadi.</p><h2>Qisqacha sharh</h2><textarea data-sharh rows="10" aria-label="Qisqacha sharh">${esc(S.sharh)}</textarea><h2>Savdo tizimi shartlari</h2>${Q.map(([k],i)=>`<div class="qa"><div class="qn"><i>${i+1}</i><span>${k}</span></div><textarea data-a="${i}" placeholder="Javobingiz" aria-label="Javob">${esc(S.ans[i])}</textarea></div>`).join('')}<div class="act"><button id="qclear">Tozalash</button><button id="plan">Qo‘shish</button></div><p id="msg" class="dn"></p>`}],
reja:['Sizning tizimingiz',()=>`<div class="frame">${(S.plan||[]).map(([k,v])=>`<div class="row"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')||'<p class="mut">Reja hali bo‘sh. “Tizim” bo‘limida javoblarni yozib, “Qo‘shish” tugmasini bosing.</p>'}</div>${S.plan&&S.plan.length?'<p><button id="pdel">Tizimni o‘chirish</button></p>':''}`]
};
let KEYS=[];
const cur=()=>pages[location.hash.slice(1)]?location.hash.slice(1):'statistika';
const D={};`Depozitni kiriting|Введите депозит|Enter deposit
Yilni kiriting|Введите год|Enter year
Tizimni o‘chirish|Удалить систему|Delete system
Bitimlar hisobi|Учёт сделок|Trade log
Jami|Итого|Total
Yillik|Год|Yearly
Bu davrda bitim yo‘q.|За этот период сделок нет.|No trades in this period.
Sana va kamida bitta summani kiriting.|Введите дату и хотя бы одну сумму.|Enter a date and at least one amount.
Bitim qo‘shish|Добавить сделку|Add trade
Bitim o‘chirish|Убрать сделку|Remove trade
Kun|День недели|Weekday
O‘zgartirish|Изменить|Edit
Bitimni o‘zgartirish|Изменить сделку|Edit trade
Zarar|Убыток|Loss
Delta foyda|Дельта прибыли|Net profit
Yakshanba|Воскресенье|Sunday
Dushanba|Понедельник|Monday
Seshanba|Вторник|Tuesday
Chorshanba|Среда|Wednesday
Payshanba|Четверг|Thursday
Juma|Пятница|Friday
Shanba|Суббота|Saturday
Savdo jurnali|Торговый журнал|Trading journal
Statistika|Статистика|Statistics
Jurnal|Журнал|Journal
Risk kalkulyatori|Калькулятор риска|Risk calculator
Cheklist|Чек-лист|Checklist
Tizim qo‘shish|Добавить систему|Add system
Sizning tizimingiz|Ваша система|Your system
Balans|Баланс|Balance
Yutuqli bitimlar|Прибыльные сделки|Winning trades
Depozit, $|Депозит, $|Deposit, $
Du|Пн|Mon
Se|Вт|Tue
Cho|Ср|Wed
Pa|Чт|Thu
Ju|Пт|Fri
Sha|Сб|Sat
Ya|Вс|Sun
Sana|Дата|Date
Vaqt|Время|Time
Instrument|Инструмент|Instrument
Order turi|Тип ордера|Order type
Turi|Тип|Type
PnL, $|PnL, $|PnL, $
Nima asosida ochildi?|Почему открыта?|Why opened?
Nima asosida yopildi?|Почему закрыта?|Why closed?
Xato va xulosalar|Ошибки и выводы|Mistakes and lessons
Ochilish sababi|Причина входа|Entry reason
Yopilish|Выход|Exit
Xulosa|Вывод|Lesson
O‘chirish|Удалить|Delete
Tasdiqlang|Подтвердите|Confirm
Yangi bitim|Новая сделка|New trade
Bitimni saqlash|Сохранить сделку|Save trade
Sana va PnL ni kiriting.|Введите дату и PnL.|Enter date and PnL.
Umumiy risk, $|Общий риск, $|Total risk, $
Umumiy bitim|Всего сделок|Total trades
Risk ko‘paytirgich|Множитель риска|Risk multiplier
Nechanchi bitimdan boshlanadi|С какой сделки начинается|Starts from trade
Lot hisoblash|Расчёт лота|Lot size
1 ta bitimga risk, $|Риск на сделку, $|Risk per trade, $
SL, punkt|SL, пункты|SL, points
1 punkt narxi, $|Цена пункта, $|Point value, $
Lot|Лот|Lot
Limitlar|Лимиты|Limits
Davr|Период|Period
Risk %|Риск %|Risk %
Risk $|Риск $|Risk $
Foyda %|Прибыль %|Profit %
Foyda $|Прибыль $|Profit $
Oylik|Месяц|Monthly
Haftalik|Неделя|Weekly
Kunlik|День|Daily
Har bitim|На сделку|Per trade
Bitim|Сделка|Trade
Risk|Риск|Risk
Foyda|Прибыль|Profit
Oldingi zarar|Прошлый убыток|Previous loss
Sof foyda|Чистая прибыль|Net profit
Belgilarni tozalash|Снять отметки|Clear ticks
Bitimdan oldin|Перед сделкой|Before the trade
Bitimdan keyin|После сделки|After the trade
Bozor holati tizimga mos|Рынок соответствует системе|Market fits the system
Muhim yangilik yo‘q|Нет важных новостей|No major news
Asosiy yo‘nalish tasdiqlandi (o‘sish/tushish)|Направление подтверждено (рост/падение)|Direction confirmed (up/down)
Narx bitim ochish zonasiga keldi|Цена в зоне входа|Price reached the entry zone
Entry signali tayyor (barcha kirish shartlari bajarildi)|Сигнал входа готов|Entry signal is ready
SL va TP belgilandi (oldindan rejalashtirildi)|SL и TP заданы заранее|SL and TP set in advance
Bitim risk qoidalariga mos (risk va lot hisoblangan)|Риск и лот рассчитаны|Risk and lot calculated
Psixologik holat yaxshi|Психологическое состояние хорошее|Good state of mind
Oldingi zararni qaytarib olishga urinmayapman|Не пытаюсь отыграться|Not chasing losses
Bozordagi harakatni o‘tkazib yuborishdan qo‘rqmayapman|Нет страха упустить движение|No fear of missing out
Oldingi foyda tufayli lot hajmini oshirganim yo‘q|Не увеличил лот после прибыли|Lot not raised after a win
G‘azab, eyforiya yoki kuchli charchoq holatida emasman|Нет злости, эйфории и сильной усталости|Not angry, euphoric or exhausted
Qoidalar ikki marta buzilgach, savdo to‘xtatiladi|После двух нарушений торговля прекращается|Stop after two rule breaks
Kunlik limitga erishilgach, terminal yopiladi|При дневном лимите терминал закрывается|Close terminal at daily limit
Barcha qoidalar bajarildi|Все правила выполнены|All rules followed
Bitim jurnalga yozildi|Сделка записана в журнал|Trade logged
Skrinshotlar saqlandi (oldingi va keyingi)|Скриншоты сохранены (до и после)|Screenshots saved (before and after)
Qoidalarga amal qilindi|Правила соблюдены|Rules followed
Xato va xulosalar qayd etildi|Ошибки и выводы записаны|Mistakes and lessons noted
Qisqacha sharh|Краткое описание|Summary
Savdo tizimi shartlari|Условия торговой системы|Trading system rules
Matn ustiga bosib o‘zgartiring, o‘zgarishlar avtomatik saqlanadi.|Нажмите на текст и измените, всё сохраняется автоматически.|Click a text to edit; changes save automatically.
Javobingiz|Ваш ответ|Your answer
Javob|Ответ|Answer
Tozalash|Очистить|Clear
Qo‘shish|Добавить|Add
Avval kamida bitta javob yozing.|Сначала напишите хотя бы один ответ.|Write at least one answer first.
Reja hali bo‘sh. “Tizim” bo‘limida javoblarni yozib, “Qo‘shish” tugmasini bosing.|Пока пусто. Заполните ответы в разделе «Добавить систему» и нажмите «Добавить».|Nothing yet. Fill in answers under “Add system” and press “Add”.
Savdo vaqti|Время торговли|Trading hours
Bozor holati|Состояние рынка|Market condition
Trend filtri|Фильтр тренда|Trend filter
Muhim zonalar|Важные зоны|Key zones
Entry tasdiqlovchilari|Подтверждения входа|Entry confirmations
Risk management|Риск-менеджмент|Risk management
Bitimni boshqarish|Управление сделкой|Trade management
Savdo qilinmaydigan holatlar|Когда не торгую|When not to trade
Kunlik limitlar|Дневные лимиты|Daily limits
Tizimni optimallashtirish|Оптимизация системы|System optimisation
Foydani yechish|Вывод прибыли|Profit withdrawal
H4 – trend, H4/H1 – zona, M15/M30 – entry|H4 – тренд, H4/H1 – зона, M15/M30 – вход|H4 – trend, H4/H1 – zone, M15/M30 – entry
Trend|Тренд|Trend
MA200, maksimum va minimum|MA200, максимумы и минимумы|MA200, highs and lows
A, V va nakopleniya zonalari|Зоны A, V и накопления|A, V and accumulation zones
Yutib yuborish patterni|Паттерн поглощения|Engulfing pattern
Xarami patterni ishtirok etsa, qo‘shimcha tasdiq bo‘ladi|Харами даёт дополнительное подтверждение|A harami adds confirmation
Maksimum / minimum|Максимум / минимум|High / low
RR 1:2, maksimum / minimum|RR 1:2, максимум / минимум|RR 1:2, high / low
Har bir bitimga balansning 0,8% risk. SL ursa, 3-bitimdan 2x risk. Maksimum 4 ta bitimga nisbatan|Риск 0,8% баланса на сделку. После SL с 3-й сделки риск x2, не более 4 сделок|0.8% of balance per trade. After SL, risk doubles from trade 3, up to 4 trades
Eng yaqin darajalarga kelsa, vaziyatga qarab Safe/B.U qilinishi mumkin. RR 1:2 ga ko‘proq urg‘u beriladi|У ближайших уровней возможен безубыток. Приоритет RR 1:2|Break-even possible at the nearest levels. RR 1:2 preferred
Kuchli yangiliklardan 30 daqiqa oldin va keyin, savdo vaqtidan tashqarida, kuchsiz tasdiqlar chiqsa|30 минут до и после сильных новостей, вне времени торговли, при слабых подтверждениях|30 minutes around major news, outside trading hours, on weak confirmations
Maksimum −3% zarar va +4% foyda|Максимум −3% убытка и +4% прибыли|Max −3% loss and +4% profit
Amaliyotda sinalgan|Проверено на практике|Tested in live practice
2 oy ketma-ket zararda chiqsa|После 2 убыточных месяцев подряд|After 2 losing months in a row
Har oy oxirida foydaning 50–60%|50–60% прибыли в конце месяца|50–60% of profit monthly
Narx H4 da MA200 dan yuqorida bo‘lsa, Buy bitim qidiriladi.|Если цена выше MA200 на H4, ищем Buy.|If price is above MA200 on H4, look for Buy.
Belgilangan vaqt oralig‘ida savdo qilinadi.|Торгуем только в заданное время.|Trade only in the set hours.
Narx H1 da Buy zonaga kelganda M15–M30 da yutib yuborish patterni kutiladi. SL pattern minimumiga, TP RR 1:2 yoki eng yaqin maksimumga qo‘yiladi.|В зоне Buy на H1 ждём поглощение на M15–M30. SL за минимум паттерна, TP RR 1:2 или ближайший максимум.|In the H1 Buy zone wait for engulfing on M15–M30. SL at pattern low, TP RR 1:2 or nearest high.
Risk depozitning 0,8%.|Риск 0,8% депозита.|Risk 0.8% of deposit.
Narx MA200 dan pastda bo‘lsa, Sell qidiriladi: shartlar Buy ning aksi.|Если цена ниже MA200, ищем Sell: условия обратные.|Below MA200 look for Sell: rules are mirrored.
M15 da yutib yuborish|Поглощение на M15|Engulfing on M15
M30 da yutib yuborish|Поглощение на M30|Engulfing on M30
M30 da harami|Харами на M30|Harami on M30
M15 da harami|Харами на M15|Harami on M15
TP ni urdi|Сработал TP|Hit TP
SL ni urdi|Сработал SL|Hit SL
Barcha qoidalarga amal qildim, shu tartibni keyingi bitimlarda ham saqlayman.|Соблюдал все правила, буду так и дальше.|Followed all rules; will keep it up.
Tasdiqni kutmasdan kirdim, keyingi safar barcha shartlar bajarilishini kutaman.|Вошёл без подтверждения, в следующий раз дождусь всех условий.|Entered without confirmation; next time I will wait.
Kirish va chiqish rejasi to‘g‘ri bajarildi, shu intizomni saqlash kerak.|План входа и выхода выполнен верно.|Entry and exit plan executed well.
Bozorning umumiy yo‘nalishini yetarlicha tekshirmadim, kirishdan oldin yuqori timeframe’ni ham tahlil qilaman.|Не проверил общее направление, буду смотреть старший таймфрейм.|Did not check the wider trend; will analyse a higher timeframe.
Yanvar|Январь|January
Fevral|Февраль|February
Mart|Март|March
Aprel|Апрель|April
May|Май|May
Iyun|Июнь|June
Iyul|Июль|July
Avgust|Август|August
Sentabr|Сентябрь|September
Oktabr|Октябрь|October
Noyabr|Ноябрь|November
Dekabr|Декабрь|December`.split('\n').forEach(l=>{const a=l.split('|');D[a[0]]=a});
const li=()=>({ru:1,en:2}[S.lang]||0);
function tr(x){const n=li();if(!n)return x;
 return x.split('\n').map(l=>{const k=l.trim();if(D[k])return l.replace(k,D[k][n]);
  return l.replace(/(\d+) bitim/g,(_,c)=>c+(n>1?' trades':' сд.')).replace('Oy natijasi',n>1?'Month result':'Итог месяца').replace(/^([A-Z][a-z]+) (\d{4})$/,(m,a,y)=>D[a]?D[a][n]+' '+y:m)}).join('\n')}
function translate(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let q;while(q=w.nextNode()){const v=tr(q.data);if(v!==q.data)q.data=v}
 el.querySelectorAll('[placeholder],[aria-label]').forEach(e=>['placeholder','aria-label'].forEach(a=>e.hasAttribute(a)&&e.setAttribute(a,tr(e.getAttribute(a)))))}
function localize(){document.documentElement.lang={ru:'ru',en:'en'}[S.lang]||'uz';
 $('#title').textContent=tr('Savdo jurnali');document.title=tr('Savdo jurnali');
 $('#lang').innerHTML=`<select id="lsel" aria-label="Til / Язык / Language">${[['uz','UZB'],['ru','RUS'],['en','ENG']].map(([k,n])=>`<option value="${k}" ${(S.lang||'uz')===k?'selected':''}>${n}</option>`).join('')}</select>`;
 translate($('#nav'));translate($('#view'))}
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
let anchor=today();
function logHtml(){
 const per=S.per||'month',monday=d=>{const x=new Date(d+'T12:00Z');x.setUTCDate(x.getUTCDate()-(x.getUTCDay()+6)%7);return x.toISOString().slice(0,10)};
 const fits=d=>per==='day'?d===anchor:per==='week'?monday(d)===monday(anchor):d.startsWith(anchor.slice(0,per==='month'?7:4));
 const list=(S.log||[]).map((t,i)=>({...t,i})).filter(t=>fits(t.d)).sort((a,b)=>a.d.localeCompare(b.d));
 const tot=k=>list.reduce((a,t)=>a+t[k],0);
 const rows=list.map((t,n)=>[n+1,t.d,money(t.r),`<span class="up">${money(t.f)}</span>`,`<span class="${t.z?'dn':''}">${money(-t.z)}</span>`,`<b class="${col(t.df)}">${money(t.df)}</b>`,`<button data-ldel="${t.i}">O‘chirish</button>`]);
 if(list.length)rows.push(['','<b>Jami</b>',money(tot('r')),money(tot('f')),money(-tot('z')),`<b class="${col(tot('df'))}">${money(tot('df'))}</b>`,'']);
 const inp=(id,l,t='number')=>`<label>${l}<input id="${id}" type="${t}" step="any" value="${t==='date'?anchor:''}"></label>`;
 return `<h2>Bitimlar hisobi</h2><p class="bar"><span class="dd"><select id="per" aria-label="Davr">${[['day','Kunlik'],['week','Haftalik'],['month','Oylik'],['year','Yillik']].map(([k,n])=>`<option value="${k}" ${per===k?'selected':''}>${n}</option>`).join('')}</select></span><input id="anchor" type="date" value="${anchor}" aria-label="Sana"></p>
 <div class="box grid">${inp('l_d','Sana','date')}${inp('l_r','Risk')}${inp('l_f','Foyda')}${inp('l_z','Zarar')}${inp('l_df','Delta foyda')}</div><p><button id="ladd">Bitim qo‘shish</button> <span id="msg" class="dn"></span></p>
 ${table(['№','Sana','Risk','Foyda','Zarar','Delta foyda',''],rows)}${list.length?'':'<p class="mut">Bu davrda bitim yo‘q.</p>'}`;
}
function calc(){
 if(cur()!=='risk')return;
 const r=S.r;
 $('#r2').innerHTML=card('Lot',r.sl>0&&r.pt>0?(r.one/r.sl/r.pt).toFixed(2):'—');
 S.lim.forEach((a,i)=>a.forEach((v,j)=>$('#l'+i+j).textContent=money(S.dep*v/100)));
}
function render(){
 $('#nav').innerHTML=Object.entries(pages).map(([k,[n]])=>`<a href="#${k}" class="${k===cur()?'on':''}">${n}</a>`).join('');
 $('#view').innerHTML=pages[cur()][1]();calc();localize();
}
addEventListener('hashchange',render);
addEventListener('input',e=>{const d=e.target.dataset;
 if('sharh' in d){S.sharh=e.target.value;save()}
 if(d.a){S.ans[d.a]=e.target.value;save()}
 if(d.l){S.lim[d.l][d.j]=+e.target.value;save();calc()}
 const k=d.r;if(k){S.r[k]=+e.target.value;save();calc();translate($('#view'))}});
addEventListener('change',e=>{const t=e.target;
 if(t.id==='lsel'){S.lang=t.value;save();render()}
 if(t.id==='year'&&+t.value>1999){Y=+t.value;render()}
 if(t.id==='ins'&&t.value){S.r.pt=+t.value;save();render()}
 if(t.id==='per'){S.per=t.value;save();render()}
 if(t.id==='anchor'&&t.value){anchor=t.value;render()}
 if(t.id==='dep'&&+t.value>0){S.dep=+t.value;save();render()}
 if(t.dataset.ck){S.ck[t.dataset.ck]=t.checked?1:0;save();render()}});
let armed;
addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.mv){M+=+b.dataset.mv;if(M<0){M=11;Y--}if(M>11){M=0;Y++}render()}
 if(b.dataset.edit){ed=+b.dataset.edit;render();$('#f_d').scrollIntoView()}
 if(b.dataset.del){if(armed!==b){armed=b;b.textContent=tr('Tasdiqlang');return}S.trades.splice(+b.dataset.del,1);ed=null;save();render()}
 if(b.id==='ladd'){const v=k=>$('#l_'+k).value,d=v('d');
  if(!d||(v('r')===''&&v('f')===''&&v('z')===''&&v('df')==='')){$('#msg').textContent=tr('Sana va kamida bitta summani kiriting.');return}
  const f=+v('f'),z=Math.abs(+v('z'));(S.log=S.log||[]).push({d,r:+v('r'),f,z,df:v('df')===''?f-z:+v('df')});anchor=d;save();render()}
 if(b.dataset.ldel){if(armed!==b){armed=b;b.textContent=tr('Tasdiqlang');return}S.log.splice(+b.dataset.ldel,1);save();render()}
 if(b.id==='pdel'){if(armed!==b){armed=b;b.textContent=tr('Tasdiqlang');return}S.plan=[];save();render()}
 if(b.id==='clear'){S.ck={};save();render()}
 if(b.id==='qclear'){if(armed!==b){armed=b;b.textContent=tr('Tasdiqlang');return}S.ans=S.ans.map(()=>'');save();render()}
 if(b.id==='plan'){const names=[...document.querySelectorAll('[data-a]')],p=names.map((_,i)=>[KEYS[i],S.ans[i]]).filter(x=>x[1].trim());
  if(!p.length){$('#msg').textContent=tr('Avval kamida bitta javob yozing.');return}
  S.plan=p;save();location.hash='reja'}
 if(b.id==='add'){const t={};for(const k of 'd v i tf side e sl tp lot r p why exit note'.split(' '))t[k]=$('#f_'+k).value;
  if(!t.d||t.p===''){$('#msg').textContent=tr('Sana va PnL ni kiriting.');return}
  t.p=+t.p;if(ed===null)S.trades.push(t);else S.trades[ed]=t;ed=null;Y=+t.d.slice(0,4);M=+t.d.slice(5,7)-1;save();render()}});
render();
