/* 印西ナビ: 日付指定の一般外来検索。公式情報確認日 2026-12-09。
 * 日付は日本の暦日。時刻比較・現在の受入可否の判定は行わない。
 * 祝日データ更新時は内閣府の公表対象年と各年の全日付を一緒に更新する。 */
(function(root,factory){
  'use strict';
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.InzaiMedicalDate=api;
})(globalThis,function(){
  'use strict';
  const CHECKED_ON='2026-12-09';
  const HOLIDAY_SOURCE='https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html';
  const HOLIDAYS={
    '2026':new Set('01-01 01-12 02-11 02-23 03-20 04-29 05-03 05-04 05-05 05-06 07-20 08-11 09-21 09-22 09-23 10-12 11-03 11-23'.split(' ')),
    '2027':new Set('01-01 01-11 02-11 02-23 03-21 03-22 04-29 05-03 05-04 05-05 07-19 08-11 09-20 09-23 10-11 11-03 11-23'.split(' '))
  };
  const names={okubo:'大久保メディカルクリニック',uchino:'内野診療所',cosmos:'コスモス皮膚科',makino:'牧の里クリニック'};
  const details={
    [names.okubo]:{scope:'内科の一般外来',source:'https://okubomedical-c.com/clinic/',bookingSource:'https://okubomedical-c.com/clinic/',booking:'予約なしの受診可（最終受付は午前11:00・午後17:00）。'},
    [names.uchino]:{scope:'一般外来（診療科・担当医は公式確認）',source:'https://www.uchino-clinic.com/time/',bookingSource:'https://www.uchino-clinic.com/instructions/',booking:'一般診療は原則予約不要。予防接種・健診は予約制。発熱外来は当日の順番受付・屋外受付。'},
    [names.cosmos]:{scope:'一般皮膚科（外部から予約不可の完全予約枠を除外）',source:'https://cosmos-hifuka.jp/access.html',bookingSource:'https://cosmos-hifuka.jp/first.html',calendar:'https://cosmos-hifuka.jp/month.html',booking:'当日の順番予約。オンライン予約できない場合は来院予約可。電話予約不可。定員により早期終了あり。'},
    [names.makino]:{scope:'一般外来（専門外来・担当医は公式確認）',source:'https://makinosato-clinic.com/診療時間',bookingSource:'https://makinosato-clinic.com/初診の方へ',bookingUpdate:'https://makinosato-clinic.com/uncategolized/%E4%BB%A4%E5%92%8C9%E5%B9%B41%E6%9C%88%E4%BB%A5%E9%99%8D%E3%81%AE%E4%BA%88%E7%B4%84%E6%96%B9%E6%B3%95%E5%A4%89%E6%9B%B4%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B-101838.html',booking:'事前予約優先。直接来院も受付。予防接種・健診は原則予約。'}
  };
  const labels={open:'診療予定',short:'短縮診療予定',closed:'休診',restricted:'一般外来対象外',conditional:'条件付き・日付別要確認',unknown:'未確認'};
  const isDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&s.slice(0,4)!=='0000'&&Number.isFinite(+new Date(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
  function todayJST(now=new Date()){
    const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(x=>[x.type,x.value]));
    return `${p.year}-${p.month}-${p.day}`;
  }
  function shift(date,n){if(!isDay(date)||!Number.isSafeInteger(n))return null;const d=new Date(date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);if(!Number.isFinite(+d))return null;const s=d.toISOString().slice(0,10);return isDay(s)?s:null}
  function holiday(date){return isDay(date)&&Object.hasOwn(HOLIDAYS,date.slice(0,4))?HOLIDAYS[date.slice(0,4)].has(date.slice(5)):null}
  const weekday=date=>isDay(date)?(new Date(date+'T00:00:00Z').getUTCDay()+6)%7:null;
  function resolveDate(mode,custom,now=new Date()){
    const today=todayJST(now);
    if(mode==='today')return today;
    if(mode==='tomorrow')return shift(today,1);
    return mode==='date'&&isDay(custom)?custom:null;
  }
  const timePattern=/^(?:[01]\d|2[0-3]):[0-5]\d$/;
  function sourceOK(s){try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
  function rulesFor(notices,name){
    if(!Object.hasOwn(notices,name)||!Array.isArray(notices[name]))return null;
    const list=[];
    for(const notice of notices[name]){
      if(!notice||!sourceOK(notice.url)||!Array.isArray(notice.rules)||!notice.rules.length)return null;
      for(const r of notice.rules){
        if(!r||!isDay(r.start)||!isDay(r.end)||r.start>r.end||!['all','0','1'].includes(r.period)||!['closed','short'].includes(r.state)||
          (r.state==='short'&&(!timePattern.test(r.endTime)||r.period==='all')))return null;
        list.push({...r,notice});
      }
    }
    return list;
  }
  function bookingFor(c,date=null){
    const d=details[c.n];if(!d)return {known:false,text:'予約条件未確認'};
    const b={known:true,text:d.booking,source:d.bookingSource,withoutAdvance:[names.okubo,names.uchino,names.makino].includes(c.n),priority:c.n===names.makino,sameDay:c.n===names.cosmos};
    if(c.n===names.makino){
      if(date&&date>='2026-12-10'){b.sameDay=true;b.text+=' 12月10日から当日順番予約の開始予定。';}
      if(date&&date>='2027-01-01')b.text+=' 2027年1月以降はオンライン予約先が変更。';
      else if(date)b.text+=' 2026年12月中と2027年1月以降でオンライン予約先が異なります。';
      else b.text+=' 当日順番予約・予約先の変更日は公式案内で確認。';
      b.update=d.bookingUpdate;
    }
    return b;
  }
  function bookingFits(b,filter){return filter==='any'||(b.known&&['withoutAdvance','sameDay','priority'].includes(filter)&&b[filter]===true)}
  function weeklySlot(c,day,period){
    if(![0,1].includes(period)||!Number.isInteger(day)||day<0||day>7||!details[c.n])return {state:'unknown',reason:'診療表未確認'};
    const code=c.d?.[day]?.[period];
    if(c.n===names.cosmos&&[5,6].includes(day)&&period===1)return {state:'restricted',reason:'土日午後の完全予約枠は外部予約不可（一般外来対象外）'};
    if(code==='0')return {state:'closed',reason:'通常診療表では休診'};
    if(code!=='1'&&code!=='2')return {state:'unknown',reason:'診療表未確認'};
    let treatment=null,reception=null;
    if(c.n===names.uchino)reception=day===6&&period===1?'13:15–16:30':period===0?c.am:c.pm;
    else treatment=c.n===names.cosmos&&[5,6].includes(day)&&period===0?'10:30–13:00':period===0?c.am:c.pm;
    if(c.n===names.okubo)reception=period===0?'予約なしの最終受付 11:00（開始未確認）':'予約なしの最終受付 17:00（開始未確認）';
    if(c.n===names.cosmos)reception='具体時刻未確認（公式ページ間で時刻表記差あり）。定員で早期終了あり。';
    return {state:code==='2'?'conditional':'open',reason:code==='2'?'隔週・条件付きの通常診療表':'通常診療表に基づく予定（当日の変更未確認）',treatment,reception};
  }
  function dateSlot(c,date,period,notices){
    if(!isDay(date)||![0,1].includes(period)||!details[c.n])return {state:'unknown',reason:'日付・診療表未確認'};
    const rules=rulesFor(notices,c.n);
    if(!rules)return {state:'unknown',reason:'臨時変更データの確認が必要'};
    const hit=rules.filter(r=>r.start<=date&&date<=r.end&&(r.period==='all'||r.period===String(period)));
    if(hit.length>1)return {state:'unknown',reason:'臨時変更の情報が重複・競合。公式で確認',notices:hit.map(r=>r.notice)};
    if(hit.length===1){const r=hit[0];return {state:r.state,reason:r.notice.label,treatment:r.state==='short'?'終了 '+r.endTime+'（開始時刻未確認）':null,reception:null,notices:[r.notice]};}
    if(date<CHECKED_ON)return {state:'unknown',reason:'確認日前の受診実績は未確認'};
    const h=holiday(date);if(h===null)return {state:'unknown',reason:'祝日データ対象年外。通常曜日への代替判定なし'};
    const day=h?7:weekday(date);
    let slot=weeklySlot(c,day,period);
    if(c.n===names.cosmos&&day===1&&slot.state==='conditional'){
      const nth=Math.ceil(Number(date.slice(8))/7);
      if(nth===2||nth===4)return {state:'closed',reason:'第2・第4火曜は休診'};
      slot={...slot,state:'open',reason:'第1・第3・第5火曜の通常診療予定（当日の変更未確認）'};
    }
    if(c.n===names.cosmos&&day===6&&slot.state==='conditional')slot={...slot,reason:'隔週日曜。日付別の公式カレンダー確認が必要'};
    if(h&&slot.state==='closed')slot={...slot,reason:'祝日・休日は通常休診'};
    return slot;
  }
  const periods=p=>p==='all'?[0,1]:p==='0'?[0]:p==='1'?[1]:[];
  const planned=s=>s==='open'||s==='short';
  function summarize(slots){
    const ss=slots.map(x=>x.state);
    if(ss.some(planned))return ss.includes('short')&&!ss.includes('open')?'short':'open';
    if(ss.includes('conditional'))return 'conditional';
    if(ss.includes('unknown')||!ss.length)return 'unknown';
    if(ss.includes('restricted'))return 'restricted';
    return 'closed';
  }
  function evaluate(c,query,notices){
    const p=periods(query.period);let slots=[];
    if(query.mode==='weekday'){
      const d=query.day==='all'?[0,1,2,3,4,5,6,7]:/^[0-7]$/.test(query.day)?[Number(query.day)]:[];
      slots=d.flatMap(day=>p.map(period=>({day,period,...weeklySlot(c,day,period)})));
    }else slots=p.map(period=>({period,...dateSlot(c,query.date,period,notices)}));
    const state=summarize(slots),booking=bookingFor(c,query.mode==='weekday'?null:query.date);
    const eligible=(planned(state)||(state==='conditional'&&query.includeConditional===true))&&bookingFits(booking,query.booking);
    return {c,slots,state,booking,eligible,bookingMatch:bookingFits(booking,query.booking)};
  }
  function render({clinics,clinicNotices,noticesFor,$,el,a,match},now=new Date()){
    const controls=['m-mode','m-date','m-booking','m-excluded','m-date-info'];
    if(controls.some(id=>!$(id))){$('mr').replaceChildren();$('ms').textContent='医療検索画面の更新が必要です。公式情報をご確認ください。';return;}
    const mode=$('m-mode').value, custom=$('m-date'), oldDay=$('day'), date=resolveDate(mode,custom.value,now);
    // 今日・明日は追従。任意日付の空欄や不正値は通常曜日に代替しない。
    custom.disabled=mode!=='date';oldDay.disabled=mode!=='weekday';
    if(mode!=='date')custom.value=date||todayJST(now);
    const r=$('mr');r.replaceChildren();
    const info=$('m-date-info');
    if(mode!=='weekday'&&!date){info.textContent='有効な日付を指定してください（日本時間）。';$('ms').textContent='検索日未指定／検索結果なし';return;}
    if(mode==='weekday')info.textContent='通常の曜日検索：特定日の休診・短縮診療は日付指定で判定します。';
    else{const h=holiday(date);info.textContent=date+'（'+'月火水木金土日'[weekday(date)]+'）／日本時間／'+(h===true?'祝日・休日':h===false?'祝日ではない':'祝日情報未確認')+(date<todayJST(now)?'／過去の受診実績は未確認':'');}
    const q={mode,date,day:oldDay.value,period:$('period').value,includeConditional:$('conditional').checked,booking:$('m-booking').value};
    const list=clinics.filter(c=>match($('mq').value,c.n+' '+c.a+' '+c.dept)).map(c=>evaluate(c,q,clinicNotices));
    const hits=list.filter(x=>x.eligible),excluded=list.filter(x=>!x.eligible);
    const count=s=>list.filter(x=>x.state===s).length;
    $('ms').textContent=`該当 ${hits.length}件／キーワード一致 ${list.length}件／掲載 ${clinics.length}施設（診療予定 ${count('open')}・短縮 ${count('short')}・休診 ${count('closed')}・条件付き ${count('conditional')}・未確認 ${count('unknown')}・一般外来対象外 ${count('restricted')}／予約条件不一致 ${list.filter(x=>!x.bookingMatch).length}）`;
    function cardFor(x){
      const {c,booking}=x,d=details[c.n],card=el('article',undefined,'card');
      card.append(el('h3',c.n),el('p',c.dept+' ／ '+c.a),el('p',d?.scope||'対象診療科未確認','note'),el('p',(mode==='weekday'?'通常表・指定時間帯：':'指定日・指定時間帯：')+labels[x.state]+(x.bookingMatch?'':'／予約条件対象外'),x.eligible?'tag':'warning'));
      if(mode==='weekday'){
        const sched=el('div',undefined,'schedule');
        for(let day=0;day<8;day++){
          const am=weeklySlot(c,day,0),pm=weeklySlot(c,day,1);
          sched.append(el('span','月火水木金土日祝'[day]+' 午前 '+labels[am.state]+'・午後 '+labels[pm.state]));
        }
        card.append(sched,el('p',c.kind+'（平日の基本枠）：午前 '+c.am+'／午後 '+c.pm),el('p',c.note));
        for(const n of noticesFor(c.n,todayJST(now))){const box=el('div',undefined,'warning clinic-notice');box.append(el('strong',n.label),el('p',n.text),a('臨時変更の公式案内 ↗',n.url));card.append(box);}
      }else{
        // 選択日の午前・午後を別々に提示。休診枠に通常時刻を出さない。
        const all=[0,1].map(period=>({period,...dateSlot(c,date,period,clinicNotices)}));
        const unique=new Set();
        for(const s of all){
          card.append(el('p',(s.period===0?'午前：':'午後：')+labels[s.state]+'／'+s.reason));
          if(planned(s.state)||s.state==='conditional')card.append(el('p','診療時間：'+(s.treatment||'未確認')+' ／ 受付時間：'+(s.reception||'未確認'),'note'));
          for(const n of s.notices||[])if(!unique.has(n)){unique.add(n);const box=el('div',undefined,'warning clinic-notice');box.append(el('p',n.text),a('日付別の公式発表 ↗',n.url));card.append(box);}
        }
      }
      card.append(el('p','通常の予約条件：'+booking.text),el('p','公式情報確認：'+CHECKED_ON+'／予約の空き・当日受入・受付の現在状況は未確認','note'));
      if(d){card.append(a('通常診療表（公式）↗',d.source),a('予約・受診条件（公式）↗',d.bookingSource));if(d.calendar)card.append(a('日付別診療カレンダー（公式）↗',d.calendar));if(booking.update)card.append(a('予約方法変更（公式）↗',booking.update));}
      return card;
    }
    for(const x of hits)r.append(cardFor(x));
    if(!hits.length)r.append(el('p','条件に合う掲載情報なし。受診可能な医療機関が存在しないことを示すものではありません。印西市の休日・夜間急病案内等をご確認ください。','warning'));
    if($('m-excluded').checked&&excluded.length){r.append(el('h3','検索対象外・要確認（該当件数に含めない）'));for(const x of excluded)r.append(cardFor(x));}
  }
  return {CHECKED_ON,HOLIDAY_SOURCE,isDay,todayJST,shift,holiday,weekday,resolveDate,rulesFor,bookingFor,bookingFits,weeklySlot,dateSlot,evaluate,render};
});
