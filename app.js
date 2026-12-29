'use strict';
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),store='iot-security.study.v1',by=Object.fromEntries(data.map(q=>[q.id,q]));
const names=['مقدمة في إنترنت الأشياء','المعمارية والمكوّنات','نمذجة التهديدات','أمن الاتصالات','العتاد والبرامج الثابتة','التشفير والخصوصية','التحديثات وتقسيم الشبكة','المراقبة والاستجابة'];
const paths={chip:'M5 5H19V19H5ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22M9 9H15V15H9Z',chart:'M3 3V21H21M8 16V11M13 16V5M18 16V8',menu:'M3 6H21M3 12H21M3 18H21',arrow:'M20 12H4M11 5L4 12L11 19',back:'M4 12H20M13 5L20 12L13 19',book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',stack:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17',shield:'M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 12L11 15L16 9',wifi:'M2 8Q12 -1 22 8M5 12Q12 5 19 12M8 16Q12 12 16 16M12 20H12.1',lock:'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17',net:'M9 2H15V8H9ZM12 8V12M5 16V12H19V16M2 16H8V22H2ZM16 16H22V22H16Z',pulse:'M2 12H7L10 3L14 21L17 12H22',close:'M5 5L19 19M19 5L5 19',check:'M4 12L9 17L20 6',flag:'M5 22V3Q9 1 12 3T20 3V14Q16 16 12 14T5 14',lang:'M2 5H14M8 2V5M12 5Q10 14 3 17M5 9L11 15M13 21L18 9L23 21M15 17H21',list:'M8 6H21M8 12H21M8 18H21M3 6H3.1M3 12H3.1M3 18H3.1'};
const ico=n=>n?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>':'';
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const bt=(label,action,cls='btn',icon='',attr='')=>`<button class="${cls}" data-a="${action}" ${attr}>${ico(icon)}${label}</button>`;
const square=(act,icon,label,on=false)=>bt('',act,'square '+(on?'primary':''),icon,`title="${label}" aria-label="${label}"`);
const bar=(i,n)=>`<div class="bar"><i style="width:${100*i/n}%"></i></div>`;
const group=(m,w)=>data.filter(q=>q.id.startsWith(m)&&(!w||q.w==w));
const track=m=>m==='b'?'بنك الأسئلة':m==='w'?'أسئلة نهاية الأسبوع':'مراجعة الأخطاء';
const all=names.map((_,i)=>i+1),letters='ABCD';
let st={last:{},sessions:{},prefs:{},log:[]},view='home',tab='b',m='b',sel,setting,session,review=false,timeout;
try{let x=JSON.parse(localStorage.getItem(store));if(x?.sessions)st=x}catch{}
if(st.bank!==150){const map={"b1":"b1","b2":"b2","b3":"b3","b4":"b4","b5":"b5","b6":"b6","b7":"b7","b8":"b8","b9":"b9","b10":"b10","b11":"b11","b12":"b12","b13":"b22","b14":"b23","b15":"b24","b16":"b25","b17":"b26","b18":"b27","b19":"b28","b20":"b29","b21":"b30","b22":"b31","b23":"b32","b24":"b33","b25":"b43","b26":"b44","b27":"b45","b28":"b46","b29":"b47","b30":"b48","b31":"b49","b32":"b50","b33":"b51","b34":"b52","b35":"b53","b36":"b54","b37":"b55","b38":"b65","b39":"b66","b40":"b67","b41":"b68","b42":"b69","b43":"b70","b44":"b71","b45":"b72","b46":"b73","b47":"b74","b48":"b75","b49":"b76","b50":"b77","b51":"b87","b52":"b88","b53":"b89","b54":"b90","b55":"b91","b56":"b92","b57":"b93","b58":"b94","b59":"b95","b60":"b96","b61":"b97","b62":"b98","b63":"b99","b64":"b109","b65":"b110","b66":"b111","b67":"b112","b68":"b113","b69":"b114","b70":"b115","b71":"b116","b72":"b117","b73":"b118","b74":"b119","b75":"b120","b76":"b121","b77":"b130","b78":"b131","b79":"b132","b80":"b133","b81":"b134","b82":"b135","b83":"b136","b84":"b137","b85":"b138","b86":"b139","b87":"b140","b88":"b141"};st.last=Object.fromEntries(Object.entries(st.last).flatMap(([id,v])=>id[0]!=='b'?[[id,v]]:map[id]?[[map[id],v]]:[]));delete st.sessions.b;delete st.sessions.e;st.bank=150}
function save(){try{localStorage.setItem(store,JSON.stringify(st))}catch{notify('تعذّر حفظ التقدّم على هذا المتصفح')}}
function notify(t){clearTimeout(timeout);$('#notice').textContent=t;timeout=setTimeout(()=>$('#notice').textContent='',3000)}
const graded=ids=>ids.filter(id=>!by[id].manual);
const missed=()=>data.filter(q=>!q.manual&&st.last[q.id]===false);
const seen=a=>a.filter(q=>q.id in st.last).length;
const acc=(n,d)=>d?Math.round(100*n/d):0;
const cats={
 win:[2,6,8,10,11,18,19,26,27,30,31,32,35],
 miss:[1,3,4,5,7,9,12,13,14,15,16,17,21,22,24,25,28,29,33,34],
 week:[6,11,20,23,26,27,30,31,32,35,36]
};
const bags={},recent={};
const captions={win:['عاشت إيدك!','صح، كمّل!','ضبطتها!','كفو والله!'],miss:['تصير، راجع الشرح','بعدك تتعلّم، عادي','خلّينا نراجعها','الجاية أحسن!'],week:['عاشت إيدك، خلّصت الأسبوع!','أسبوع كامل، كفو!','هسه تستاهل استراحة!']};
let reactionTimer;
function nextCat(kind){
 if(!bags[kind]?.length){
  const list=bags[kind]=shuffled([...cats[kind]]);
  if(list[list.length-1]===recent[kind])list.unshift(list.pop());
 }
 recent[kind]=bags[kind].pop();
 return String(recent[kind]).padStart(2,'0');
}
function sticker(kind){
 const id=nextCat(kind),lines=captions[kind],caption=lines[Math.floor(Math.random()*lines.length)];
 const src=typeof CAT_FILES!=='undefined'?CAT_FILES[id]:'stickers/'+id+'.jpg';
 return `<img src="${src}" alt="" width="108" height="108"><strong lang="ar" dir="rtl">${caption}</strong>`;
}
function dismissCat(){
 clearTimeout(reactionTimer);
 const el=$('#cat-pop');
 el.hidden=true;el.innerHTML='';
}

function reactionEnabled(){return st.prefs.stickers!==false}
function stickerSetting(){
 return `<label class="sticker-setting"><input id="stickers" type="checkbox" role="switch" ${reactionEnabled()?'checked':''}> ستيكرات الإجابات وإكمال الأسبوع</label>`
}
function react(kind){
 if(!reactionEnabled())return;
 dismissCat();
 const pop=$('#cat-pop');
 pop.innerHTML='<div class="cat-card">'+sticker(kind)+square('dismiss-cat','close','إخفاء الستيكر')+'</div>';
 pop.hidden=false;
 reactionTimer=setTimeout(dismissCat,2450);
}
function completion(s){
 if(!reactionEnabled()||m==='e'||!s.done)return '';
 const answered=new Set(s.ids.filter(id=>s.answers[id]!=null));
 const weeks=all.filter(w=>group(m,w).length&&group(m,w).filter(q=>!q.manual).every(q=>answered.has(q.id)));
 if(!weeks.length)return '';
 const label=weeks.length===1?'أكملت الأسبوع '+weeks[0]:'أكملت '+weeks.length+' أسابيع';
 return `<div class="week-cat"><h3>${label}</h3>${sticker('week')}</div>`
}
function nav(){
 dismissCat();
 const links=[['الرئيسية','home'],['بنك الأسئلة','config:b'],['نهاية الأسبوع','config:w'],['أخطائي','errors']];
 const list=links.map(([n,a])=>bt(n,a,(view===a||view==='quiz'&&a==='config:'+m)?'active':'')).join('');
 $('header').innerHTML=`<div class="wrap head">${bt('<bdi>IoT Security</bdi>','home','brand','chip')}<nav>${list}</nav><div class="row">${bt('تقدّمي','stats','btn','chart')}${square('menu','menu','القائمة').replace('class="square','class="mobile square')}</div></div>`;
 return list
}
function home(){
 view='home';nav();review=false;
 const a=st.sessions[st.recent],resume=a&&!a.done;
 main.innerHTML=`<section class="hero"><div class="wrap"><div class="intro"><div class="eyebrow">مراجعة الامتحان النهائي</div>
 <h1>اختبر معلوماتك في<br><span class="orange">أمن إنترنت الأشياء</span></h1>
 <p>تدرّب على أسئلة المادة بالإنكليزي، مع ترجمة عربية وشرح لكل إجابة.</p>
 <div class="row actions">${bt('بنك الأسئلة','config:b','btn primary','arrow')}${bt('أسئلة نهاية الأسبوع','config:w','btn','book')}</div>
 ${resume?bt('متابعة '+track(st.recent)+' · '+Object.keys(a.answers).length+' من '+a.ids.length,'resume:'+st.recent,'link floating','arrow'):''}</div></div></section>
 <section class="stats"><div class="wrap">${[['150','سؤال في البنك'],['37','سؤال نهاية أسبوع'],['8','محاضرات'],[acc(seen(data),data.length)+'%','نسبة الإنجاز']].map(([a,b])=>`<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('')}</div></section>
 <section class="section wrap"><div class="row spread"><h2>تدرّب حسب المحاضرة</h2><div class="seg">${['b','w'].map(t=>bt(track(t),'tab:'+t,tab===t?'on':'','',`aria-pressed="${tab===t}"`)).join('')}</div></div>
 <div class="tiles">${names.map((n,i)=>{let a=group(tab,i+1);return a.length?bt(`<div class="row spread">${ico(['wifi','stack','shield','net','chip','lock','list','pulse'][i])}<small>الأسبوع ${i+1}</small></div><h3>${n}</h3><small>${seen(a)} من ${a.length} سؤال</small>${bar(seen(a),a.length)}`,'config:'+tab+':'+(i+1),'tile'):''}).join('')}</div>
 </section>`
}
function popup(markup){dismissCat();dlg.innerHTML=markup;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
const closeBtn=()=>square('close','close','إغلاق');
function configure(t,w){
 sel=w?[Number(w)]:all.filter(x=>group(t,x).length);setting={t,practice:true,shuffle:false,count:0};
 const old=st.sessions[t];
 popup(`<div class="pad"><div class="row spread"><h2>${track(t)}</h2>${closeBtn()}</div>
 ${old&&!old.done?bt('متابعة الجلسة المحفوظة · '+Object.keys(old.answers).length+' من '+old.ids.length,'resume:'+t,'link','arrow'):''}
 <div class="row spread part"><h3>اختر أسبوعاً أو أكثر</h3>${bt('إلغاء الكل','all','link')}</div><div class="wpick">${names.map((name,i)=>group(t,i+1).length?`<label class="pick"><input type="checkbox" value="${i+1}" ${sel.includes(i+1)?'checked':''}><span>${i+1}. ${name}</span><bdi>${group(t,i+1).length}</bdi></label>`:'').join('')}</div>
 
 <div class="seg part">${bt('تدريب فوري','mode:practice','on')}${bt('اختبار ذاتي','mode:test','')}</div>
 <p class="muted" id="mode-info">يظهر الحل والشرح بعد كل إجابة.</p>
 ${stickerSetting()}<div class="config part"><label>عدد الأسئلة<select id="count"></select></label><label>ترتيب الأسئلة<select id="order"><option value="0">حسب المصدر</option><option value="1">عشوائي</option></select></label></div></div>
 <div class="sticky">${bt('ابدأ','start','btn primary wide','arrow')}</div>`);adjust()
}
const weekCount=()=>all.filter(w=>group(setting.t,w).length).length;
const pool=()=>group(setting.t).filter(q=>sel.includes(q.w));
function adjust(){sel=[...dlg.querySelectorAll('.pick input:checked')].map(el=>+el.value);const n=pool().length;
 dlg.querySelector('[data-a=all]').textContent=sel.length===weekCount()?'إلغاء الكل':'تحديد الكل';
 $('#count').innerHTML='<option value="0">الكل ('+n+')</option>'+Array.from({length:Math.max(0,n-1)},(_,i)=>'<option>'+(i+1)+'</option>').join('');
 $('#count').disabled=!n;updateStart()}
function updateStart(){const n=Number($('#count').value)||pool().length,b=dlg.querySelector('[data-a=start]');if($('#manual-info'))$('#manual-info').hidden=!sel.includes(5);b.disabled=!n;b.innerHTML=ico('arrow')+(n?'ابدأ الآن · '+n+' سؤال':'اختر أسبوعاً للبدء')}
dlg.onchange=e=>{if(e.target.id==='stickers'){st.prefs.stickers=e.target.checked;save();dismissCat();return;}if(e.target.matches('.pick input'))adjust();else updateStart()};
function shuffled(arr){arr=[...arr];for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
function begin(t,arr,practice=true){
 let old=st.sessions[t];if(old&&!old.done&&Object.keys(old.answers).length&&!confirm('بدء جلسة جديدة يستبدل الجلسة المحفوظة لهذا المسار. هل تريد المتابعة؟'))return;
 if(!arr.length)return;
 st.sessions[t]={ids:arr.map(q=>q.id),i:0,answers:{},flags:{},practice,done:false};resume(t)
}
function resume(t){dlg.close();m=t;st.recent=t;session=st.sessions[t];review=false;save();if(session.done)result();else quiz();scrollTo(0,0)}
const source=q=>q.id[0]==='b'?'البنك · سؤال '+q.id.slice(1):'نهاية الأسبوع · سؤال '+q.id.split('-')[1];
function sheet(){
 let s=session;
 return `<div class="row spread"><h3>ورقة الإجابة</h3><bdi>${Object.keys(s.answers).length} / ${s.ids.length}</bdi></div><div class="nums">${s.ids.map((id,i)=>{const a=s.answers[id],flag=s.flags[id];return bt(i+1,'jump:'+i,'num '+(a==null?'':by[id].manual?'filled':s.practice||s.done?a===by[id].k?'good':'bad':'filled')+(s.i===i?' current':'')+(flag?' flagged':''),'',`aria-label="سؤال ${i+1}${flag?' معلّم':''}${a!=null?' تمت الإجابة':''}"`)}).join('')}</div>${bt(s.done?'عرض النتيجة':'تسليم الإجابات',s.done?'result':'finish','btn wide','check')}`
}
function quiz(){
 view='quiz';nav();
 const s=session,i=s.i,q=by[s.ids[i]],a=s.answers[q.id],end=i===s.ids.length-1,reveal=!q.manual&&(s.done||s.practice&&a!=null),ok=q.k===a;
 const toggle=(k,label)=>bt(label,'trans:'+k,'toggle '+(st.prefs[k]?'on':''),'lang','aria-pressed="'+!!st.prefs[k]+'"');
 main.innerHTML=`<div class="wrap study"><div class="subhead">${bt(s.done?'النتائج':'حفظ وخروج',s.done?'result':'home','back','back')}<small>${track(m)} · ${s.done?'مراجعة':s.practice?'تدريب':'اختبار'}</small>${bt('ورقة الإجابة','sheet','mobile link','list')}</div>
 <div class="tools"><div class="row">${square('prev','back','السابق').replace('<button ',i?'<button ':'<button disabled ')}${square('flag','flag','تعليم السؤال',s.flags[q.id])}</div><div class="row">${bar(i+1,s.ids.length)}<bdi>${i+1} / ${s.ids.length}</bdi></div>${bt(end?s.done?'النتيجة':'تسليم':'التالي',end?s.done?'result':'finish':'next','btn primary',end?'check':'arrow')}</div>
 <div class="layout"><article class="question"><div class="row spread"><small>الأسبوع ${q.w} · ${source(q)}</small>${q.manual?'<span class=muted>خارج الدرجة</span>':`<div class="trail">${toggle('q','ترجمة السؤال')}${toggle('a','ترجمة الخيارات')}</div>`}</div>
 ${q.manual?`<h2>مراجعة شخصية · سؤال 61</h2>
 <p class="muted">نص السؤال وخياراته في ملف بنك الأسئلة الأصلي، صفحة 7. سجّل اختيارك هنا أو انتقل للسؤال التالي. اختيارك محفوظ دون تصحيح.</p>
 <div class="manual" dir="ltr">${[...letters].map((l,j)=>bt(l,'answer:'+j,'btn '+(a===j?'primary':''),'',(s.done?'disabled ':'')+'aria-pressed="'+(a===j)+'"')).join('')}</div>
 <p role="status">${a==null?'لم تسجّل اختياراً':'اختيارك الشخصي · '+letters[a]}</p>`:`<h2 lang="en" dir="ltr">${esc(q.en[0])}</h2>${st.prefs.q?'<p class="ar">'+esc(q.ar[0])+'</p>':''}
 ${q.en.slice(1).map((v,j)=>bt(`<bdi>${letters[j]}</bdi><span class="txt"><span lang="en">${esc(v)}</span>${st.prefs.a&&v!==q.ar[j+1]?'<span dir="rtl" class="ar">'+esc(q.ar[j+1])+'</span>':''}</span>${reveal&&j===q.k?ico('check'):reveal&&j===a?ico('close'):''}`,'answer:'+j,'opt '+(reveal?j===q.k?'good':j===a?'bad':'':a===j?'chosen':''),'',(reveal?'disabled ':'')+'aria-pressed="'+(a===j)+'"')).join('')}
 ${reveal?`<section class="why" role="status"><strong class="${ok?'correct':'wrong'}">${ok?'إجابة صحيحة':(a==null?'لم تُجب':'إجابة غير صحيحة')+' · الصحيح '+letters[q.k]}</strong><p>${esc(q.ex)}</p><small>المحاضرة ${q.w} · ${q.p?'صفحة '+q.p:q.id[0]==='b'?'بنك الأسئلة':'أسئلة المراجعة · القسم A'}</small></section>`:''}
 `}</article><aside class="gridbox">${sheet()}</aside></div></div>`
}
function jump(n){if(n<0||n>=session.ids.length)return;dlg.close();session.i=n;save();quiz();scrollTo(0,0)}
function mark(q){st.last[q.id]=q.manual?'reviewed':q.k===session.answers[q.id]}
function answer(j){let s=session,q=by[s.ids[s.i]];if(s.done||!q.manual&&s.practice&&s.answers[q.id]!=null)return;s.answers[q.id]=j;if(s.practice)mark(q);save();quiz();if(s.practice&&!q.manual)react(j===q.k?'win':'miss')}
function finish(){
 const s=session;if(s.done)return;
 let left=graded(s.ids).filter(id=>s.answers[id]==null).length;
 if(!confirm((left?'باقي '+left+' سؤال بدون إجابة، وتُحسب بصفر. ':'')+'تسلّم الإجابات وتعرض النتيجة؟'))return;
 dlg.close();s.done=true;
 for(let id of s.ids)if(s.answers[id]!=null)mark(by[id]);
 if(graded(s.ids).length)st.log.unshift({m,n:graded(s.ids).length,good:graded(s.ids).filter(id=>s.answers[id]===by[id].k).length,at:Date.now()});st.log=st.log.slice(0,30);save();result()
}
function listing(ids,check){return ids.map((id,i)=>{let q=by[id],a=check?session.answers[id]:null;return bt(`<bdi>${check?i+1:q.w}</bdi><span lang="en">${esc(q.en[0])}</span>${check?(q.manual?'مراجعة':a==null?'—':a===q.k?'<strong class="correct">✓</strong>':'<strong class="wrong">✕</strong>'):ico('back')}`,check?'jump:'+i:'one:'+id,'history')}).join('')}
function result(){
 view='result';nav();let s=session,ids=s.ids,auto=graded(ids),n=auto.length,bad=auto.filter(id=>s.answers[id]!==by[id].k),left=auto.filter(id=>s.answers[id]==null).length;
 main.innerHTML=`<section class="wrap section"><h2>نتيجة ${track(m)}</h2>${completion(s)}<div class="panel"><div class="score"><bdi>${n?(+(100*(n-bad.length)/n).toFixed(2))+'%':'—'}</bdi></div><p>${n-bad.length} صحيحة · ${bad.length-left} خاطئة · ${left} بلا إجابة</p><div class="row part">${bt('مراجعة الإجابات','jump:0','btn primary','book')}${bad.length?bt('إعادة غير الصحيحة والمتروكة','redo'):''}${bt('الرئيسية','home')}</div></div><div class="panel">${listing(ids,true)}</div></section>`;scrollTo(0,0)
}
function errors(){
 view='errors';nav();let items=missed(),old=st.sessions.e;
 main.innerHTML=`<section class="wrap section"><h2>أخطائي (${items.length})</h2><p class="muted">تختفي الأسئلة من القائمة عندما تجيب عنها بشكل صحيح.</p><div class="part">${items.length?bt('تدرّب على أخطائي','retry','btn primary'):bt('اختر اختباراً','config:b','btn primary')}${old&&!old.done?bt('متابعة المراجعة','resume:e'):''}</div>${items.length?'<div class="panel">'+listing(items.map(x=>x.id),false)+'</div>':''}</section>`;scrollTo(0,0)
}
function stats(){
 view='stats';nav();main.innerHTML=`<section class="section wrap"><h2>تقدّمي</h2><p class="muted">محفوظ على هذا المتصفح.</p>${['b','w'].map(t=>{let a=group(t),s=st.sessions[t];return `<div class="panel"><div class="row spread"><h3>${track(t)}</h3><bdi>${seen(a)} / ${a.length}</bdi></div>${bar(seen(a),a.length)}<div class="part">${bt('اختبار جديد','config:'+t,'btn primary')}${s?bt(s.done?'آخر نتيجة':'متابعة الجلسة','resume:'+t):''}</div></div>`}).join('')}<div class="panel"><h3>سجل الاختبارات</h3>${st.log.map(l=>`<div class="row spread part"><span>${track(l.m)} · ${new Date(l.at).toLocaleDateString('en-GB')}</span><bdi>${l.good} / ${l.n}</bdi></div>`).join('')||'<p class="muted">تظهر النتائج هنا بعد تسليم الاختبار.</p>'}</div>${bt('مراجعة أخطائي','errors','btn floating')}</section>`;scrollTo(0,0)
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-a]');if(!b||b.disabled)return;
 let [a,v,w]=b.dataset.a.split(':');
 if(['config','stats','home','errors','close'].includes(a))dlg.close();
 switch(a){
 case 'dismiss-cat':dismissCat();break;
 case 'menu':popup('<div class="pad"><div class="row spread"><h3>القائمة</h3>'+closeBtn()+'</div><div class="menu">'+nav()+'</div></div>');break;
 case 'home':home();scrollTo(0,0);break;
 case 'config':configure(v,w);break;
 case 'tab':tab=v;home();break;
 case 'stats':stats();break;
 case 'errors':errors();break;
 case 'all':dlg.querySelectorAll('.pick input').forEach(el=>el.checked=sel.length!==weekCount());adjust();break;
 case 'mode':setting.practice=v==='practice';dlg.querySelectorAll('.seg button').forEach(el=>el.classList.toggle('on',el===b));$('#mode-info').textContent=setting.practice?'يظهر الحل والشرح بعد كل إجابة.':'تقدر تغيّر إجاباتك، ويظهر التصحيح بعد التسليم فقط.';break;
 case 'start':{let arr=pool();if($('#order').value==='1')arr=shuffled(arr);begin(setting.t,arr.slice(0,+$('#count').value||arr.length),setting.practice);break}
 case 'resume':resume(v);break;
 case 'next':jump(session.i+1);break;
 case 'prev':jump(session.i-1);break;
 case 'jump':jump(+v);break;
 case 'flag':{let id=session.ids[session.i];session.flags[id]=!session.flags[id];save();quiz();break}
 case 'trans':st.prefs[v]=!st.prefs[v];save();quiz();break;
 case 'answer':answer(+v);break;
 case 'sheet':popup('<div class="pad">'+closeBtn()+sheet()+'</div>');break;
 case 'finish':finish();break;
 case 'result':result();break;
 case 'one':begin('e',[by[v]]);break;
 case 'retry':begin('e',missed());break;
 case 'redo':begin('e',graded(session.ids).filter(id=>session.answers[id]!==by[id].k).map(id=>by[id]));break
 }
});
document.addEventListener('keydown',e=>{if(view!=='quiz'||dlg.open||e.altKey||e.ctrlKey||e.metaKey)return;let k=e.key.toUpperCase();if(/^[1-4A-D]$/.test(k))answer(+k?+k-1:letters.indexOf(k))});
home();
