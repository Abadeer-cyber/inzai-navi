/* 印西ナビ：承認済み更新情報。外部への送信・既存データの変更を行わない。 */
(function(){
'use strict';
const CATEGORIES=['新規オープン','オープン予定','閉店・移転','イベント・お祭り','商業施設の催事','子育て情報','公園・レジャー','駐車場情報','行政・公共施設','料金改定','営業時間変更','リンク切れ','地域ニュース','鉄道・バス・道路情報','防災・気象情報'];
const TOWNS=['印西市','船橋市','白井市','八千代市','我孫子市','柏市','鎌ケ谷市','佐倉市','成田市','四街道市','龍ケ崎市','取手市','栄町','酒々井町','利根町'];
const DATE=/^\d{4}-\d{2}-\d{2}$/;
const MOBILE=/(?:^|\D)(?:0[789]0|\+81[ -]?[789]0)[ -]?\d{4}[ -]?\d{4}(?:\D|$)/;
const MAX=40;
const TIME=/^(?:[01]\d|2[0-3]):[0-5]\d$/;
const SAFETY_STATES=['解除済み','過去の記録','啓発・予定'];
function day(v){if(typeof v!=='string'||!DATE.test(v))return false;const d=new Date(v+'T00:00:00Z');return !isNaN(d.getTime())&&d.toISOString().slice(0,10)===v}
function today(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function str(v,n){return typeof v==='string'&&v.trim().length>0&&v.length<=n&&!MOBILE.test(v)}
function https(v){try{const u=new URL(v);return typeof v==='string'&&v.length<=2048&&u.protocol==='https:'&&!u.username&&!u.password&&!MOBILE.test(decodeURIComponent(v))}catch{return false}}
function key(x){return [x.town,x.category,x.title.normalize('NFKC').replace(/\s+/g,'').toLowerCase(),x.startsOn||'',x.publishedOn].join('|')}
function validEntry(x,now){return x&&typeof x==='object'&&typeof x.id==='string'&&/^[a-z0-9][a-z0-9_-]{7,79}$/.test(x.id)&&CATEGORIES.includes(x.category)&&TOWNS.includes(x.town)&&str(x.title,100)&&str(x.summary,240)&&day(x.publishedOn)&&day(x.checkedOn)&&x.publishedOn<=x.checkedOn&&x.checkedOn<=now&&https(x.sourceUrl)&&https(x.rightsUrl)&&str(x.rightsBasis,200)&&(!x.startsOn||day(x.startsOn))&&(!x.endsOn||day(x.endsOn))&&(!x.startsOn||!x.endsOn||x.startsOn<=x.endsOn)&&(!['イベント・お祭り','商業施設の催事'].includes(x.category)||(day(x.startsOn)&&day(x.endsOn)))&&(!x.targetId||str(x.targetId,100))&&(x.publishedTime===undefined||(typeof x.publishedTime==='string'&&TIME.test(x.publishedTime)))&&(x.occurredOn===undefined||(day(x.occurredOn)&&x.occurredOn<=x.checkedOn))&&(x.place===undefined||str(x.place,120))&&(x.sourceName===undefined||str(x.sourceName,100))&&(x.noticeState===undefined||(x.category==='防災・気象情報'&&SAFETY_STATES.includes(x.noticeState)))&&(x.category!=='防災・気象情報'||(SAFETY_STATES.includes(x.noticeState)&&day(x.endsOn)&&(x.noticeState==='啓発・予定'||x.endsOn<=x.checkedOn)))}
function validate(feed,now){
 if(!feed||feed.schemaVersion!==1||!Array.isArray(feed.entries)||!(feed.updatedOn===null||day(feed.updatedOn))||(feed.updatedOn!==null&&feed.updatedOn>now)||(feed.entries.length>0&&feed.updatedOn===null))throw new Error('データ形式不正');
 const ids=new Set(),keys=new Set();
 for(const x of feed.entries){if(!validEntry(x,now)||ids.has(x.id)||keys.has(key(x))||x.checkedOn>feed.updatedOn)throw new Error('不正または重複した更新情報');ids.add(x.id);keys.add(key(x))}
 return feed.entries.slice();
}
function node(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el}
function source(label,url){const a=node('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function mountLinks(){
 document.querySelectorAll('.release100').forEach(el=>{
  if(el.querySelector('[data-daily-updates-link]'))return;
  const a=node('a','🆕 最新の地域情報・ニュース・店舗・イベント ›','quick');
  a.href='updates.html';a.setAttribute('data-daily-updates-link','');el.appendChild(a);
 });
}
async function main(){
 const app=document.getElementById('daily-updates-app');
 if(!app){mountLinks();return}
 const status=document.getElementById('du-status'),results=document.getElementById('du-results'),category=document.getElementById('du-category'),town=document.getElementById('du-town'),query=document.getElementById('du-query'),archive=document.getElementById('du-archive'),more=document.getElementById('du-more');
 CATEGORIES.forEach(x=>category.appendChild(new Option(x,x)));TOWNS.forEach(x=>town.appendChild(new Option(x,x)));
 let feed,entries,limit=MAX;
 try{const r=await fetch(new URL('daily-updates.json',document.baseURI),{cache:'no-cache',credentials:'same-origin'});if(!r.ok)throw new Error('取得不可');feed=await r.json();entries=validate(feed,today());}
 catch{status.textContent='更新情報を取得できませんでした。未取得の情報を推測表示しません。通常版・簡易閲覧版をご利用ください。';return}
 function render(){
  const now=today(),q=query.value.normalize('NFKC').trim().toLowerCase();
  const rows=entries.filter(x=>(!category.value||x.category===category.value)&&(!town.value||x.town===town.value)&&(archive.checked||!x.endsOn||x.endsOn>=now)&&(!q||[x.title,x.summary,x.town,x.category].join(' ').normalize('NFKC').toLowerCase().includes(q))).sort((a,b)=>b.publishedOn.localeCompare(a.publishedOn)||(b.publishedTime||'').localeCompare(a.publishedTime||'')||b.checkedOn.localeCompare(a.checkedOn)||a.id.localeCompare(b.id));
  results.replaceChildren();
  status.textContent='承認済み更新情報 '+entries.length.toLocaleString('ja-JP')+'件 ／ 該当 '+rows.length.toLocaleString('ja-JP')+'件'+(feed.updatedOn?' ／ 最終反映 '+feed.updatedOn:' ／ 初回更新待ち');
  if(!rows.length)results.appendChild(node('p',entries.length?'条件に一致する更新情報はありません。':'まだ承認済みの更新情報はありません。これは地域に新着情報が存在しないことを示すものではありません。'));
  rows.slice(0,limit).forEach(x=>{
   const a=node('article');a.appendChild(node('span',x.category+' ／ '+x.town,'tag'));a.appendChild(node('h2',x.title));a.appendChild(node('p',x.summary));
   const period=x.startsOn||x.endsOn?(x.startsOn||'開始日未確認')+(x.endsOn&&x.endsOn!==x.startsOn?' ～ '+x.endsOn:''):'';
   const state=x.endsOn&&x.endsOn<now?'終了':x.startsOn&&x.startsOn>now?'予定':'';
   if(period)a.appendChild(node('p',period+(state?'（'+state+'）':''),'meta'));
   if(x.noticeState)a.appendChild(node('p','状態：'+x.noticeState+'（発表時点の情報・最新状況は公式へ）','meta'));
   if(x.place)a.appendChild(node('p','場所：'+x.place,'meta'));
   if(x.occurredOn)a.appendChild(node('p','発生・実施：'+x.occurredOn,'meta'));
   a.appendChild(node('p','発表 '+x.publishedOn+(x.publishedTime?' '+x.publishedTime+'（日本時間）':'（時刻未公表・未確認）')+' ／ 確認 '+x.checkedOn,'meta'));
   const links=node('p');links.appendChild(source((x.sourceName||'公式情報')+' ↗',x.sourceUrl));links.appendChild(document.createTextNode('　'));links.appendChild(source('利用条件 ↗',x.rightsUrl));a.appendChild(links);
   if(x.category==='料金改定')a.appendChild(node('small','掲載料金は調査時点の参考情報です。実際の料金・利用条件は、ご利用前に施設・店舗へ直接ご確認ください。'));
   results.appendChild(a);
  });
  more.hidden=rows.length<=limit;
 }
 for(const el of [category,town,query,archive])el.addEventListener(el===query?'input':'change',()=>{limit=MAX;render()});
 more.addEventListener('click',()=>{limit+=MAX;render()});render();
}
if(typeof module==='object'&&module.exports){module.exports={validate,validEntry,day,key,CATEGORIES,TOWNS};return}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',main,{once:true});else main();
})();
