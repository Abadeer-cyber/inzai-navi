'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const old=require('../guide.js');
const m=require('../medical-date.js');
const [ok,uc,co,ma]=old.clinics;
const N=old.clinicNotices;
const slot=(c,d,p)=>m.dateSlot(c,d,p,N);
const state=(c,d,p)=>slot(c,d,p).state;
const all=(d)=>old.clinics.map(c=>[state(c,d,0),state(c,d,1)]);
const query=(c,date,over={})=>m.evaluate(c,{mode:'date',date,period:'all',includeConditional:false,booking:'any',...over},N);
const count=d=>old.clinics.filter(c=>query(c,d).eligible).length;
const deep=()=>JSON.parse(JSON.stringify(N));
test('既存の4施設、5案内、6ルール、30地域案内を維持',()=>{
  assert.equal(old.clinics.length,4);assert.equal(Object.values(N).flat().length,5);
  assert.equal(Object.values(N).flat().flatMap(n=>n.rules).length,6);
  assert.equal(old.groups.reduce((n,g)=>n+g.items.length,0),30);
  for(const c of old.clinics)assert.ok(m.rulesFor(N,c.n));
});
test('日本時間の日付境界：12月30日 00:00:00',()=>{
  assert.equal(m.todayJST(new Date('2026-12-29T14:59:59.999Z')),'2026-12-29');
  assert.equal(m.todayJST(new Date('2026-12-29T15:00:00.000Z')),'2026-12-30');
});
test('日本時間の年越しと明日',()=>{
  assert.equal(m.resolveDate('today','',new Date('2026-12-31T14:59:59.999Z')),'2026-12-31');
  assert.equal(m.resolveDate('today','',new Date('2026-12-31T15:00:00.000Z')),'2027-01-01');
  assert.equal(m.resolveDate('tomorrow','',new Date('2026-12-31T14:59:59.999Z')),'2027-01-01');
  assert.equal(m.resolveDate('tomorrow','',new Date('2026-12-31T15:00:00.000Z')),'2027-01-02');
});
test('月末・閏日・年末の日付演算',()=>{
  assert.equal(m.shift('2026-12-31',1),'2027-01-01');assert.equal(m.shift('2027-02-28',1),'2027-03-01');
  assert.equal(m.shift('2028-02-28',1),'2028-02-29');assert.equal(m.shift('2028-02-29',1),'2028-03-01');
  assert.equal(m.shift('2026-12-01',-1),'2026-11-30');
});
test('不正日付を拒否し曜日へのフォールバックをしない',()=>{
  for(const d of ['',null,'2026-02-29','2026-12-32','2026-13-01','2026-1-01','0000-01-01','2026-12-30T00:00:00Z']){
    assert.equal(m.isDay(d),false);assert.equal(m.resolveDate('date',d),null);assert.equal(state(ok,d,0),'unknown');
  }
  assert.ok(m.isDay('2028-02-29'));assert.equal(m.resolveDate('date','2026-12-30'),'2026-12-30');
});
test('内閣府公表年の全日付と件数、振替休日・国民の休日',()=>{
  for(const [y,n] of [['2026',18],['2027',17]]){let total=0;for(let d=y+'-01-01';d.slice(0,4)===y;d=m.shift(d,1))if(m.holiday(d))total++;assert.equal(total,n);}
  for(const d of ['2026-05-06','2026-09-22','2027-03-22','2027-01-01'])assert.equal(m.holiday(d),true);
  assert.equal(m.holiday('2026-12-30'),false);assert.equal(m.holiday('2028-01-01'),null);
});
test('12月30日（水）は全4施設・午前午後とも休診、該当0',()=>{
  assert.equal(m.weekday('2026-12-30'),2);assert.deepEqual(all('2026-12-30'),Array(4).fill(['closed','closed']));assert.equal(count('2026-12-30'),0);
});
test('休診期間の最終日・年越し・通常再開',()=>{
  for(const d of ['2026-12-31','2027-01-01','2027-01-02'])assert.equal(count(d),0);
  assert.equal(state(ok,'2027-01-04',0),'closed');assert.equal(state(ok,'2027-01-05',0),'open');
  assert.equal(state(uc,'2027-01-02',0),'closed');assert.equal(state(uc,'2027-01-03',0),'open');
  assert.equal(state(co,'2027-01-03',0),'closed');assert.equal(state(co,'2027-01-04',0),'open');
  assert.equal(state(ma,'2027-01-03',0),'closed');assert.equal(state(ma,'2027-01-04',0),'open');
  assert.equal(count('2027-01-03'),1);assert.equal(count('2027-01-04'),3);
});
test('開始日の直前・直後',()=>{
  assert.equal(state(co,'2026-12-26',0),'open');assert.equal(state(co,'2026-12-27',0),'closed');
  assert.equal(state(ok,'2026-12-29',0),'open');assert.equal(state(ok,'2026-12-30',0),'closed');
  assert.equal(state(ma,'2026-12-29',1),'open');assert.equal(state(ma,'2026-12-30',1),'closed');
});
test('内野12月29日午前のみ、受付時間と診療時間を分離',()=>{
  assert.equal(state(uc,'2026-12-29',0),'open');assert.equal(state(uc,'2026-12-29',1),'closed');
  assert.equal(slot(uc,'2026-12-29',0).reception,'08:15–11:30');assert.equal(slot(uc,'2026-12-29',0).treatment,null);
  assert.equal(query(uc,'2026-12-29',{period:'0'}).eligible,true);assert.equal(query(uc,'2026-12-29',{period:'1'}).eligible,false);
});
test('内野の日曜午後受付は13:15–16:30、診療時刻ではない',()=>{
  assert.equal(slot(uc,'2027-01-03',1).reception,'13:15–16:30');assert.equal(slot(uc,'2027-01-03',1).treatment,null);
});
test('牧の里12月19日11:00は診療終了のみ・受付締切は未確認',()=>{
  const s=slot(ma,'2026-12-19',0);assert.equal(s.state,'short');assert.match(s.treatment,/終了 11:00/);assert.equal(s.reception,null);
  assert.equal(state(ma,'2026-12-19',1),'closed');assert.equal(state(ma,'2026-12-18',0),'open');
  assert.equal(query(ma,'2026-12-19',{period:'0'}).eligible,true);assert.equal(query(ma,'2026-12-19',{period:'1'}).eligible,false);
});
test('大久保：診療終了と予約なし受付締切の違い',()=>{
  const am=slot(ok,'2026-12-09',0),pm=slot(ok,'2026-12-09',1);
  assert.equal(am.treatment,'09:00–12:00');assert.match(am.reception,/11:00/);
  assert.equal(pm.treatment,'14:00–17:30');assert.match(pm.reception,/17:00/);
});
test('コスモス：第1・3・5火曜と第2・4火曜',()=>{
  for(const d of ['2026-12-15','2027-01-05','2027-03-30'])assert.equal(state(co,d,0),'open');
  for(const d of ['2026-12-22','2027-01-12','2027-01-26'])assert.equal(state(co,d,0),'closed');
});
test('コスモス隔週日曜は確定しない。条件付き選択の切替',()=>{
  assert.equal(state(co,'2026-12-13',0),'conditional');assert.equal(query(co,'2026-12-13').eligible,false);
  assert.equal(query(co,'2026-12-13',{includeConditional:true}).eligible,true);
  assert.equal(state(co,'2026-12-13',1),'restricted');assert.equal(query(co,'2026-12-13',{period:'1',includeConditional:true}).eligible,false);
});
test('土日午前の時間と、外部予約不可の土日午後枠',()=>{
  assert.equal(slot(co,'2026-12-12',0).treatment,'10:30–13:00');assert.equal(state(co,'2026-12-12',1),'restricted');
  assert.match(slot(co,'2026-12-12',0).reception,/具体時刻未確認/);
});
test('祝日優先：通常月曜でも1月11日、振替休日3月22日は全休',()=>{
  assert.equal(m.weekday('2027-01-11'),0);assert.equal(count('2027-01-11'),0);assert.equal(count('2027-03-22'),0);
});
test('対象外年・過去実績を断定しない',()=>{
  for(const d of ['2028-01-03','2026-12-08'])for(const c of old.clinics){assert.equal(state(c,d,0),'unknown');assert.equal(query(c,d,{includeConditional:true}).eligible,false);}
});
test('予約条件フィルタ・休診は予約条件に関係なく除外',()=>{
  for(const c of [ok,uc,ma])assert.equal(m.bookingFits(m.bookingFor(c,'2026-12-10'),'withoutAdvance'),true);
  assert.equal(m.bookingFits(m.bookingFor(co,'2026-12-10'),'withoutAdvance'),false);
  assert.equal(query(co,'2026-12-09',{booking:'sameDay'}).eligible,true);
  assert.equal(query(ok,'2026-12-30',{booking:'withoutAdvance'}).eligible,false);
  assert.equal(query(ma,'2026-12-10',{booking:'priority'}).eligible,true);
});
test('牧の里の当日順番予約の開始日と2027年の予約先変更',()=>{
  assert.equal(m.bookingFor(ma,'2026-12-09').sameDay,false);
  assert.equal(m.bookingFor(ma,'2026-12-10').sameDay,true);
  assert.match(m.bookingFor(ma,'2027-01-01').text,/予約先が変更/);
});
test('欠損・不正なルール・競合したルールは未確認',()=>{
  const n=deep();n[ok.n][0].rules.push({...n[ok.n][0].rules[0]});assert.equal(m.dateSlot(ok,'2026-12-30',0,n).state,'unknown');
  const bad=deep();bad[ok.n][0].rules[0].start='2026-12-32';assert.equal(m.dateSlot(ok,'2026-12-30',0,bad).state,'unknown');
  const unsafe=deep();unsafe[ok.n][0].url='javascript:alert(1)';assert.equal(m.dateSlot(ok,'2026-12-30',0,unsafe).state,'unknown');
  const missing=deep();delete missing[ok.n];assert.equal(m.dateSlot(ok,'2026-12-30',0,missing).state,'unknown');
});
test('旧曜日検索とイベント判定は維持',()=>{
  for(const c of old.clinics)for(const day of ['all','0','1','2','3','4','5','6','7'])for(const period of ['all','0','1'])for(const cond of [true,false]){
    assert.equal(m.evaluate(c,{mode:'weekday',day,period,includeConditional:cond,booking:'any'},N).eligible,old.matches(c,day,period,cond));
  }
  assert.ok(old.eventFits({start:'2026-12-09',end:'2026-12-10',published:'2026-12-08'},'upcoming','2026-12-09'));
});
