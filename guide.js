(function(){'use strict';
const groups=[{"key":"children","icon":"🧒","title":"子どもの居場所","items":[{"name":"こども食堂","desc":"開催場所・対象・予約条件を確認。","url":"https://www.city.inzai.lg.jp/kosodatenavi/0000020442.html"},{"name":"学習支援","desc":"市内在住の小4〜18歳で対象世帯の条件あり。木下・中央南・草深で実施。","url":"https://www.city.inzai.lg.jp/kosodatenavi/0000019344.html"},{"name":"不登校・教育相談","desc":"教育センターの教育相談・こども相談。","url":"https://newcenter.inzai.ed.jp/window"},{"name":"教育支援センター","desc":"緑のまきば・森のステーション等の支援内容を確認。","url":"https://newcenter.inzai.ed.jp/index.php/jigyo"},{"name":"居場所づくり支援","desc":"食堂・学習支援・プレーパークの運営団体向け制度。利用者への給付ではありません。","url":"https://www.city.inzai.lg.jp/kosodatenavi/0000021591.html"}]},{"key":"community","icon":"👥","title":"地域活動・自治会","items":[{"name":"自治会・町内会加入","desc":"地域の自治会へ相談。不明の場合は市民活動推進課へ。個人連絡先は市窓口で申請。","url":"https://www.city.inzai.lg.jp/0000017521.html"},{"name":"自治会の行政案内","desc":"設立・届出・行政回覧・活動支援。","url":"https://www.city.inzai.lg.jp/soshiki/5-1-6-0-0_2.html"},{"name":"市民活動支援センター","desc":"活動団体の登録・相談・施設利用。","url":"https://www.city.inzai.lg.jp/0000000207.html"},{"name":"生涯学習・サークル","desc":"令和8年度の講座・団体案内。募集状況や会費は公式で確認。","url":"https://www.city.inzai.lg.jp/0000017783.html"},{"name":"ボランティア","desc":"社会福祉協議会の登録団体・活動相談・募集。","url":"https://www.inzaishakyo.jp/volunteer.php"}]},{"key":"culture","icon":"🏛️","title":"文化財・史跡図鑑","items":[{"name":"宝珠院観音堂","desc":"小倉1138／国指定重要文化財（建造物）。見学条件は事前確認。","url":"https://www.city.inzai.lg.jp/0000004863.html"},{"name":"木下貝層","desc":"木下万葉公園／国指定天然記念物。指定地での化石採集は禁止。","url":"https://www.city.inzai.lg.jp/0000005009.html"},{"name":"泉新田大木戸野馬堀遺跡","desc":"泉地区／市指定史跡。見学・経路は公式で確認。","url":"https://www.city.inzai.lg.jp/0000003919.html"},{"name":"指定・登録文化財一覧","desc":"指定区分や所在地を確認。全件が見学可能とは限りません。","url":"https://www.city.inzai.lg.jp/0000000354.html"},{"name":"文化財マップ・散策","desc":"公式地図から散策先を探す。私有地・公開条件に注意。","url":"https://www.city.inzai.lg.jp/0000019181.html"},{"name":"歴史・地域学習","desc":"文化財や地域の歴史に関する公式案内。","url":"https://www.city.inzai.lg.jp/category/3-6-2-0-0.html"}]},{"key":"disaster","icon":"🛡️","title":"防災総合マップ","items":[{"name":"避難所・避難場所","desc":"市防災ポータルで開設・発令状況や対象災害を確認。","url":"https://www.city.inzai.lg.jp/bousaiportal/"},{"name":"ハザードマップ（地図検索）","desc":"市公式地理情報システムで浸水・土砂災害等の想定を確認。","url":"https://www.city.inzai.lg.jp/bousaiportal/0000013924.html"},{"name":"ハザードマップ（資料）","desc":"市公式の防災地図資料。","url":"https://www.city.inzai.lg.jp/bousaiportal/0000008837.html"},{"name":"防災のお知らせ","desc":"避難施設変更、復旧、支援情報等。","url":"https://www.city.inzai.lg.jp/bousaiportal/news/0001.html"}]},{"key":"transport","icon":"🚦","title":"道路・ライフライン","items":[{"name":"道路交通情報","desc":"市の交通情報から道路交通情報センター・高速道路等を確認。","url":"https://www.city.inzai.lg.jp/bousaiportal/category/16-7-0-0-0.html"},{"name":"鉄道・バス情報","desc":"北総線・JR・ふれあいバス・路線バス等の案内。","url":"https://www.city.inzai.lg.jp/0000021865.html"},{"name":"北総線の運行情報","desc":"最新状況は鉄道会社の公式ページへ。","url":"https://www.hokuso-railway.co.jp/train_info/"},{"name":"停電情報","desc":"東京電力パワーグリッド。反映遅延・未掲載の場合あり。","url":"https://teideninfo.tepco.co.jp/"},{"name":"断水・水道事業者","desc":"市営・県営・長門川水道企業団の担当区域と連絡先。","url":"https://www.city.inzai.lg.jp/0000000913.html"}]},{"key":"notices","icon":"📣","title":"地域のお知らせ","items":[{"name":"市公式の新着情報","desc":"行政・施設・子育て等の公式発表。","url":"https://www.city.inzai.lg.jp/m/news/0001.html"},{"name":"公式イベントカレンダー","desc":"開催日と掲載・募集日を区別して確認。","url":"https://www.city.inzai.lg.jp/event2/0curr_1.html"},{"name":"ビッグホップ","desc":"商業施設の公式催事情報。","url":"https://www.bighop.jp/event/eventnews.jsp"},{"name":"イオンモール千葉ニュータウン","desc":"商業施設の公式イベント情報。","url":"https://chibanewtown.aeonmall.jp/event"},{"name":"印西市文化ホール","desc":"主催者の公演・講座等の公式案内。","url":"https://www.inzai-bunka.jp/"}]}],clinics=[{"n":"大久保メディカルクリニック","a":"鹿黒南","dept":"内科","kind":"診療時間","am":"09:00–12:00","pm":"14:00–17:30","d":["11","11","11","10","11","10","00","00"],"note":"予約なしの最終受付は午前11:00・午後17:00。整形外科等は別の診療表。","url":"https://okubomedical-c.com/clinic/"},{"n":"内野診療所","a":"内野","dept":"内科・小児科・皮膚科","kind":"受付時間","am":"08:15–11:30","pm":"14:15–17:30","d":["11","11","00","11","11","00","11","00"],"note":"日曜午後の受付は13:15–16:30。発熱外来は予約条件を公式で確認。","url":"https://www.uchino-clinic.com/"},{"n":"コスモス皮膚科","a":"中央北","dept":"皮膚科","kind":"一般診療時間","am":"09:30–12:00","pm":"15:00–18:00","d":["11","22","11","01","11","10","20","00"],"note":"土日午前10:30–13:00。土日午後は外部から予約できない完全予約枠のため一般診療検索から除外。第2・4火曜、隔週日曜は休診。","url":"https://cosmos-hifuka.jp/access.html"},{"n":"牧の里クリニック","a":"小林北","dept":"総合診療科・内科・小児科・小外科","kind":"診療時間","am":"08:50–12:30","pm":"15:00–18:00","d":["11","11","00","11","11","10","00","00"],"note":"年末年始・受付の詳細・臨時変更は公式で確認。","url":"https://makinosato-clinic.com/"}];
// 施設の公式発表（2026-12-09再確認）。日付検索は rules を優先し、曜日検索は案内として表示。
const clinicNotices={
  "大久保メディカルクリニック": [
    {
      "until": "2027-01-04",
      "rules": [{"start":"2026-12-30","end":"2027-01-04","period":"all","state":"closed"}],
      "label": "年末年始の休診",
      "text": "2026年12月30日〜2027年1月4日は休診。",
      "url": "https://okubomedical-c.com/news/"
    }
  ],
  "内野診療所": [
    {
      "until": "2027-01-03",
      "rules": [{"start":"2026-12-29","end":"2026-12-29","period":"1","state":"closed"},{"start":"2026-12-30","end":"2027-01-02","period":"all","state":"closed"}],
      "label": "年末年始の診療",
      "text": "2026年12月29日は午前通常診療・午後休診。12月30日〜2027年1月2日は休診。1月3日から通常診療。休診中のオンライン診療は公式案内で確認。",
      "url": "https://www.uchino-clinic.com/2026/11/17/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E8%A8%BA%E7%99%82%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/"
    }
  ],
  "コスモス皮膚科": [
    {
      "until": "2027-01-04",
      "rules": [{"start":"2026-12-27","end":"2027-01-03","period":"all","state":"closed"}],
      "label": "年末年始の休診",
      "text": "2026年12月27日〜2027年1月3日は休診。1月4日から診療。",
      "url": "https://cosmos-hifuka.jp/index.html"
    }
  ],
  "牧の里クリニック": [
    {
      "until": "2026-12-19",
      "rules": [{"start":"2026-12-19","end":"2026-12-19","period":"0","state":"short","endTime":"11:00"}],
      "label": "臨時の診療時間変更",
      "text": "2026年12月19日の診療は11:00まで。受付の締切は公式案内で確認。",
      "url": "https://makinosato-clinic.com/"
    },
    {
      "until": "2027-01-04",
      "rules": [{"start":"2026-12-30","end":"2027-01-03","period":"all","state":"closed"}],
      "label": "年末年始の休診",
      "text": "2026年12月30日〜2027年1月3日は休診。1月4日から診療。",
      "url": "https://makinosato-clinic.com/"
    }
  ]
};
function noticesFor(name,date){return isDay(date)&&Object.hasOwn(clinicNotices,name)?clinicNotices[name].filter(n=>isDay(n.until)&&date<=n.until):[]}
function matches(c,day,period,conditional){const ds=day==="all"?c.d:[c.d[Number(day)]];return ds.some(p=>typeof p==="string"&&(period==="all"?[...p]:[p[Number(period)]]).some(x=>x==="1"||(conditional&&x==="2")))}
function isDay(s){if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+"T00:00:00Z");return Number.isFinite(+d)&&d.toISOString().slice(0,10)===s}
function shift(s,n){const d=new Date(s+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
function eventFits(x,mode,t){if(!isDay(x.start)||!isDay(x.end)||x.start>x.end)return false;if(mode==="ongoing")return x.start<=t&&x.end>=t&&x.start!==x.end;if(mode==="deadline")return x.end>=t&&isDay(x.deadline)&&x.deadline>=t&&x.deadline<=shift(t,7);if(mode==="recent")return x.end>=t&&isDay(x.published)&&x.published>=shift(t,-2)&&x.published<=t;return x.end>=t}
if(typeof module==='object'&&module.exports){module.exports={groups,clinics,clinicNotices,noticesFor,matches,isDay,shift,eventFits};return}
const $=id=>document.getElementById(id);
function el(t,s,c){const n=document.createElement(t);if(s!==undefined)n.textContent=s;if(c)n.className=c;return n}
function safe(s){try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
function a(text,url){const n=el('a',text,'action');if(safe(url)){n.href=url;n.target='_blank';n.rel='noopener noreferrer'}return n}
function match(q,s){const norm=v=>String(v||'').normalize('NFKC').toLowerCase().trim();return norm(q).split(/\s+/).every(t=>norm(s).includes(t))}
function medical(){
  if(!globalThis.InzaiMedicalDate){$('mr').replaceChildren();$('ms').textContent='医療検索の読み込みに失敗しました。公式情報をご確認ください。';return}
  globalThis.InzaiMedicalDate.render({clinics,clinicNotices,noticesFor,$,el,a,match});
}
function guides(){const r=$('guide-groups');r.replaceChildren();let count=0;for(const g of groups){const sec=el('section');sec.id=g.key;sec.append(el('h2',g.icon+' '+g.title));if(['disaster','transport'].includes(g.key))sec.append(el('p','現在の発令・開設・運行・供給状況は取得していません。公式情報を確認してください。','warning'));if(g.key==='notices'){const l=el('a','承認済み地域情報・更新一覧 ›','action');l.href='updates.html';sec.append(l)}let n=0;for(const x of g.items){if(!match($('gq').value,g.title+' '+x.name+' '+x.desc))continue;const c=el('article',undefined,'card');c.append(el('h3',x.name),el('p',x.desc),a(x.url.startsWith('https://www.city.inzai.lg.jp/')?'印西市公式 ↗':'公式情報 ↗',x.url),el('p','確認：2026-12-07','note'));sec.append(c);n++;count++}if(n)r.append(sec)}$('gs').textContent='案内 '+count+'件／全30項目'}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
let events=[],ready=false;
function renderEvents(){if(!ready)return;const list=events.filter(x=>eventFits(x,$('emode').value,today())&&match($('eq').value,x.title+' '+x.town)).sort((a,b)=>a.start.localeCompare(b.start));$('es').textContent='承認済みイベント '+list.length+'件（既存カレンダーとは別集計）';const r=$('er');r.replaceChildren();for(const x of list){const c=el('article',undefined,'card');c.append(el('h3',x.title),el('p',x.town+' ／ '+x.start+(x.start===x.end?'':'〜'+x.end)),el('p','公式発表：'+x.published+'／申込期限：未確認','note'),a('主催者・公式の詳細 ↗',x.url));r.append(c)}if(!list.length)r.append(el('p','条件に合う承認済み情報なし。未収録イベントは含みません。','warning'))}
async function load(){try{const r=await fetch('daily-updates.json',{cache:'no-cache',credentials:'same-origin'});if(!r.ok)throw Error();const f=await r.json();if(f.schemaVersion!==1||!Array.isArray(f.entries)||!isDay(f.updatedOn)||f.updatedOn>today())throw Error();const ids=new Set();for(const x of f.entries){if(!x||typeof x.id!=='string'||ids.has(x.id)||!isDay(x.publishedOn)||!isDay(x.checkedOn)||x.publishedOn>x.checkedOn||x.checkedOn>f.updatedOn||!safe(x.sourceUrl)||!safe(x.rightsUrl))throw Error();ids.add(x.id);if(!['イベント・お祭り','商業施設の催事'].includes(x.category))continue;if(!isDay(x.startsOn)||!isDay(x.endsOn)||x.startsOn>x.endsOn||typeof x.title!=='string'||typeof x.town!=='string')throw Error();events.push({title:x.title,town:x.town,start:x.startsOn,end:x.endsOn,published:x.publishedOn,url:x.sourceUrl})}ready=true;renderEvents()}catch{$('es').textContent='更新情報の取得・検証に失敗しました。既存カレンダーと公式情報をご利用ください。';$('er').replaceChildren()}}
for(const id of ['mq','day','period','conditional','m-mode','m-date','m-booking','m-excluded']){
  const input=$(id);if(input)input.addEventListener(id==='mq'?'input':'change',medical);
}
// 長時間開いた画面でも、日本時間の日付が変われば再検索する。
let lastMedicalDay=today();
function refreshMedicalDay(){const d=today();if(d!==lastMedicalDay){lastMedicalDay=d;medical()}}
window.addEventListener('focus',refreshMedicalDay);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshMedicalDay()});
setInterval(refreshMedicalDay,15000);
$('gq').addEventListener('input',guides);$('eq').addEventListener('input',renderEvents);$('emode').addEventListener('change',renderEvents);medical();guides();load();
})();