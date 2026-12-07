/* 印西ナビ：暮らし・地域ガイド追加データと共通検索の拡張。
 * 既存 guide.js の医療・イベント・既存案内は変更しない。
 * 新規データは個別の事実と公式ページへの案内のみ。 */
(function(){
'use strict';
const extra=[
  {
    "key": "children",
    "icon": "🧒",
    "title": "子どもの居場所",
    "items": [
      {
        "name": "こども家庭センター",
        "desc": "妊娠・出産から子育てまで、保健と福祉の相談をまとめて受けられる市の窓口。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000017605.html",
        "type": "相談",
        "tags": "妊婦 産後ケア 乳幼児健診 育児",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "家庭児童相談",
        "desc": "18歳未満の子どもと家庭の悩みに対応。面接は事前予約が必要です。受付条件は市の案内へ。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000016540.html",
        "type": "相談",
        "tags": "しつけ 学校 友達 不登校 親子 生活",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "地域子育て支援拠点",
        "desc": "乳幼児と保護者・妊産婦向けの交流、遊び、育児相談。年齢や休止・移転状況は拠点ごとに確認。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000016636.html",
        "type": "公式一覧",
        "tags": "赤ちゃん 親子 児童館 開設日",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "こども施設ガイド",
        "desc": "市の令和8年度版。園、児童館、親子の交流施設や子育て相談を調べられます。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000018044.html",
        "type": "公式一覧",
        "tags": "保育園 幼稚園 認定こども園 移動児童館",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "病児・病後児保育",
        "desc": "生後57日から小学3年生まで。市内在住または市内施設等への通園・通学などの条件があり、利用前に登録・受入条件を確認。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000016559.html",
        "type": "制度",
        "tags": "発熱 病気 預ける 仕事",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "ファミリー・サポート・センター",
        "desc": "会員同士の子育て援助。送迎や一時的な預かりを相談でき、事前登録が必要です。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000016553.html",
        "type": "制度",
        "tags": "ファミサポ 学童 送迎 一時保育",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "あめちゃんしょくどう",
        "desc": "高花地区の飲食店を会場とする子ども食堂。市の掲載では第3月曜日の開催。最新日程・利用条件は市の案内先で確認。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000020442.html",
        "type": "個別案内",
        "tags": "高花 食事 親子 居場所",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "おおもり子ども食堂",
        "desc": "大森まちづくり会館を会場とし、小学生の登録制で活動。開催日・登録条件・参加費は市の案内先で確認。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000020442.html",
        "type": "個別案内",
        "tags": "大森 食事 小学生 弁当",
        "checkedOn": "2026-12-07"
      }
    ]
  },
  {
    "key": "community",
    "icon": "👥",
    "title": "地域活動・自治会",
    "items": [
      {
        "name": "市民活動団体を探す",
        "desc": "市民活動支援センターの公式ページから登録団体一覧・講座・助成情報へ移動できます。",
        "url": "https://inzaici.machikatsu.co.jp/inzai-shimikatsu/index.html",
        "type": "公式一覧",
        "tags": "NPO 趣味 ボランティア 仲間",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "市民活動団体の登録・活動室予約",
        "desc": "団体の登録要件、必要書類、活動室の予約方法を運営施設の案内で確認。",
        "url": "https://inzaici.machikatsu.co.jp/inzai-shimikatsu/guide/index.html",
        "type": "手続き",
        "tags": "会議 会場 印刷 活動場所",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "子育てサークルの設立・登録",
        "desc": "親子交流のグループをつくりたい場合の市の案内。児童館等で登録条件を確認できます。",
        "url": "https://www.city.inzai.lg.jp/kosodatenavi/0000015830.html",
        "type": "手続き",
        "tags": "ママ パパ 仲間 親子 サークル",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "公共施設の空き状況・予約",
        "desc": "公民館やスポーツ施設など、市の予約システムの利用方法と対象施設。利用登録・料金は各施設へ。",
        "url": "https://www.city.inzai.lg.jp/0000000301.html",
        "type": "予約",
        "tags": "体育館 テニス 会議室 文化ホール 公民館",
        "checkedOn": "2026-12-07"
      }
    ]
  },
  {
    "key": "culture",
    "icon": "🏛️",
    "title": "文化財・史跡図鑑",
    "items": [
      {
        "name": "木下交流の杜歴史資料センター",
        "desc": "木下1489-1にある市立の歴史資料施設。団体で利用する場合は事前に施設へ確認。",
        "url": "https://www.city.inzai.lg.jp/0000005283.html",
        "type": "施設",
        "tags": "木下 歴史 博物館 学習 展示",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "印旛歴史民俗資料館",
        "desc": "岩戸1742。印旛沼周辺の生活文化や考古資料などを紹介する市立施設。開館日・休館日は公式へ。",
        "url": "https://www.city.inzai.lg.jp/0000001550.html",
        "type": "施設",
        "tags": "岩戸 印旛沼 博物館 民俗資料",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "吉高の大桜",
        "desc": "吉高地区のヤマザクラで、市指定天然記念物。個人所有のため私有地に立ち入らず、見学条件を確認。",
        "url": "https://www.city.inzai.lg.jp/0000005081.html",
        "type": "文化財",
        "tags": "桜 春 花見 自然 吉高",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "地区別の文化財散策資料",
        "desc": "木下、小林、大森、永治、船穂、六合、宗像、本埜などの文化財案内を市のパンフレットで確認。",
        "url": "https://www.city.inzai.lg.jp/0000011204.html",
        "type": "公式資料",
        "tags": "散歩 歴史 散策 コース 地域学習",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "市史・歴史研究資料",
        "desc": "市史や地域の文化財についての刊行物を探す。頒布方法や価格は市の案内へ。",
        "url": "https://www.city.inzai.lg.jp/0000019448.html",
        "type": "公式資料",
        "tags": "郷土 民話 書籍 研究",
        "checkedOn": "2026-12-07"
      }
    ]
  },
  {
    "key": "disaster",
    "icon": "🛡️",
    "title": "防災総合マップ",
    "items": [
      {
        "name": "指定緊急避難場所・指定避難所",
        "desc": "危険から退避する場所と避難生活を送る施設は役割が異なります。災害種別・開設状況は必ず市で確認。",
        "url": "https://www.city.inzai.lg.jp/bousaiportal/0000008839.html",
        "type": "公式一覧",
        "tags": "地震 洪水 土砂災害 福祉避難所",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "防災総合ガイドブック",
        "desc": "令和8年3月発行の市の資料。地震、水害、避難、持出品、帰宅困難対策などを事前確認。",
        "url": "https://www.city.inzai.lg.jp/bousaiportal/0000008834.html",
        "type": "公式資料",
        "tags": "備蓄 家族 非常持出 防災訓練",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "風水害に備える",
        "desc": "台風・大雨に備え、危険区域・避難先・移動経路を確認するための市の案内。",
        "url": "https://www.city.inzai.lg.jp/bousaiportal/0000022002.html",
        "type": "備え",
        "tags": "台風 大雨 洪水 浸水",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "災害情報の受信方法",
        "desc": "防災行政無線の履歴、公式SNS、メール、緊急速報等への市の案内。複数手段を準備してください。",
        "url": "https://www.city.inzai.lg.jp/bousaiportal/category/16-4-1-0-0.html",
        "type": "公式情報源",
        "tags": "防災行政無線 LINE 緊急速報",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "印西市防災メールの登録",
        "desc": "市の地震・気象・防犯・災害等の配信を受けるための登録方法。登録先は公式ページで確認。",
        "url": "https://www.city.inzai.lg.jp/bousaiportal/0000008864.html",
        "type": "登録",
        "tags": "通知 警報 メール 防犯",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "全国避難所ガイドの利用方法",
        "desc": "災害関連の音声・文字情報を受け取るサービスについて、市が案内しています。",
        "url": "https://www.city.inzai.lg.jp/bousaiportal/0000015361.html",
        "type": "公式情報源",
        "tags": "避難 アプリ 通知 多言語",
        "checkedOn": "2026-12-07"
      }
    ]
  },
  {
    "key": "transport",
    "icon": "🚦",
    "title": "道路・ライフライン",
    "items": [
      {
        "name": "ふれあいバスの路線・時刻表",
        "desc": "令和8年2月改正の市の基本路線案内。臨時迂回・運休・最新の時刻は運行事業者や市の最新発表へ。",
        "url": "https://www.city.inzai.lg.jp/0000017347.html",
        "type": "公式時刻表",
        "tags": "コミュニティバス 牧の原 布佐 印旛 本埜",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "ふれあいバスの乗継検索",
        "desc": "市が案内する民間経路検索サービスを利用できます。遅延や臨時変更は反映されない場合があります。",
        "url": "https://www.city.inzai.lg.jp/0000021613.html",
        "type": "経路検索",
        "tags": "乗り換え 電車 バス 運賃",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "道路交通情報センター",
        "desc": "日本道路交通情報センターの公式サービスから一般道・高速道路の交通情報を確認。運転中の操作は禁止。",
        "url": "https://www.jartic.or.jp/s/service/internet/",
        "type": "公式情報源",
        "tags": "通行止め 渋滞 工事 事故 道路",
        "checkedOn": "2026-12-07"
      }
    ]
  },
  {
    "key": "notices",
    "icon": "📣",
    "title": "地域のお知らせ",
    "items": [
      {
        "name": "子育て支援施設のおたより",
        "desc": "児童館・子育て支援施設の市公式更新一覧。開設日やイベントの新着案内を確認。",
        "url": "https://www.city.inzai.lg.jp/soshiki/15-1-1-0-0_3.html",
        "type": "公式更新一覧",
        "tags": "児童館 広場 親子 イベント",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "地域包括支援のお知らせ",
        "desc": "市の高齢者支援・認知症関連の講座や地域の見守り情報への入口。申込・開催期間を確認。",
        "url": "https://www.city.inzai.lg.jp/soshiki/3-8-13-0-0_2.html",
        "type": "公式更新一覧",
        "tags": "介護 高齢者 見守り 講座",
        "checkedOn": "2026-12-07"
      }
    ]
  },
  {
    "key": "life",
    "icon": "🏠",
    "title": "暮らし・行政手続き",
    "items": [
      {
        "name": "引越し・出生等の手続きチェックシート",
        "desc": "転入・転居・転出・出生・結婚・離婚など、状況に応じた手続きや持参物を確認。すべての手続きが網羅されるわけではありません。",
        "url": "https://www.city.inzai.lg.jp/0000020996.html",
        "type": "公式資料",
        "tags": "引っ越し 移住 転入届 出生届 婚姻",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "市役所に行かずにできる手続き",
        "desc": "転出・証明書取得などの電子・郵送手続き。転入届は原則市の窓口で行う必要があります。",
        "url": "https://www.city.inzai.lg.jp/0000021800.html",
        "type": "手続き",
        "tags": "マイナンバー 住民票 コンビニ 郵送",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "住民登録・住所変更",
        "desc": "転入・転出・転居等の必要書類、届出条件や窓口を確認。期限のある手続きは早めに市へ。",
        "url": "https://www.city.inzai.lg.jp/0000001359.html",
        "type": "手続き",
        "tags": "世帯分離 住民票 住所 期限",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "ごみ分別・収集曜日・粗大ごみ",
        "desc": "令和8年版の分別案内、品目別区分、地区別収集日、粗大ごみの申込方法を確認。地区・祝日等の条件は市の最新情報へ。",
        "url": "https://www.city.inzai.lg.jp/0000001685.html",
        "type": "公式一覧",
        "tags": "燃えるごみ 資源ごみ 電池 プラスチック リサイクル",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "消費生活センター",
        "desc": "契約や購入、悪質商法などの相談先。市内在住・在勤・在学の方が対象です。",
        "url": "https://www.city.inzai.lg.jp/0000005194.html",
        "type": "相談",
        "tags": "詐欺 訪問販売 解約 トラブル",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "犬の登録・狂犬病予防",
        "desc": "犬の登録、転居や所有者変更、予防注射の手続き。マイクロチップ装着・登録状況により手続きが異なります。",
        "url": "https://www.city.inzai.lg.jp/0000001117.html",
        "type": "手続き",
        "tags": "ペット 犬 引越し 注射",
        "checkedOn": "2026-12-07"
      }
    ]
  },
  {
    "key": "welfare",
    "icon": "🤝",
    "title": "福祉・介護・生活相談",
    "items": [
      {
        "name": "福祉の相談先一覧",
        "desc": "生活の困りごと、高齢者、障がい者など、相談内容に応じた市の窓口を探せます。",
        "url": "https://www.city.inzai.lg.jp/0000022190.html",
        "type": "公式一覧",
        "tags": "生活困窮 障害 障がい 相談 支援",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "地域包括支援センター",
        "desc": "高齢者と家族の介護・福祉・保健・医療の相談先。市内5か所の担当地区と受付時間は公式へ。",
        "url": "https://www.city.inzai.lg.jp/0000019524.html",
        "type": "相談",
        "tags": "介護予防 高齢者 ケアマネジャー",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "オレンジカフェ（認知症カフェ）",
        "desc": "認知症の方・家族・地域住民の交流や学びの機会。令和8年度の予定を公式で確認。",
        "url": "https://www.city.inzai.lg.jp/0000017607.html",
        "type": "交流",
        "tags": "認知症 介護者 高齢者 カフェ",
        "checkedOn": "2026-12-07"
      },
      {
        "name": "介護と医療サポートガイド",
        "desc": "在宅療養、介護と医療の相談先を探す市の資料。令和8年5月改訂版への入口。",
        "url": "https://www.city.inzai.lg.jp/0000014195.html",
        "type": "公式資料",
        "tags": "訪問診療 在宅医療 介護 家族",
        "checkedOn": "2026-12-07"
      }
    ]
  }
];
const order=['children','community','culture','disaster','transport','notices','life','welfare'];
const baseCount=30,total=68;
function norm(s){return String(s||"").normalize("NFKC").toLowerCase().trim()}
function matches(q,g,x){return norm(q).split(/\s+/).every(t=>norm([g.title,x.name,x.desc,x.type,x.tags].join(" ")).includes(t))}
function safeUrl(s){return typeof s==="string"&&/^https:\/\/[a-z0-9.-]+(?:\/|$)/i.test(s)&&!/[<>\s]/.test(s)&&!/^https:\/\/[^/]*@/.test(s)}
function validData(groups){const names=new Set();return groups.every(g=>/^[a-z]+$/.test(g.key)&&g.items.length&&g.items.every(x=>{const k=g.key+"|"+norm(x.name);if(names.has(k))return false;names.add(k);return x.name&&x.desc&&x.type&&x.tags&&x.checkedOn==="2026-12-07"&&safeUrl(x.url)&&!/(?:^|\D)0[789]0[- ]?\d{4}[- ]?\d{4}(?:\D|$)/.test(JSON.stringify(x))}))}
if(typeof module==='object'&&module.exports){module.exports={extra,order,baseCount,total,norm,matches,safeUrl,validData};return}
const root=document.getElementById('guide-groups'),q=document.getElementById('gq'),status=document.getElementById('gs');
if(!root||!q||!status||!validData(extra))return;
const node=(t,s,c)=>{const n=document.createElement(t);if(s!==undefined)n.textContent=s;if(c)n.className=c;return n};
const findGroup=key=>Array.from(root.children).find(n=>n.id===key);
const filterLabel=node('label','カテゴリー ');
const select=node('select');select.id='guide-category-plus';filterLabel.htmlFor=select.id;
const all=node('option','すべてのカテゴリー');all.value='all';select.append(all);
for(const g of extra){const o=node('option',g.icon+' '+g.title);o.value=g.key;select.append(o)}
filterLabel.append(select);status.before(filterLabel);
const nav=document.querySelector('nav.grid[aria-label="カテゴリー"]');
if(nav){for(const g of extra){if(nav.querySelector('a[href="#'+g.key+'"]'))continue;const a=node('a',undefined,'tile');a.href='#'+g.key;const i=node('span',g.icon);i.setAttribute('aria-hidden','true');a.append(i,document.createTextNode(g.title));nav.append(a)}
 for(const a of nav.querySelectorAll('a[href^="#"]')){const key=a.getAttribute('href').slice(1);if(!order.includes(key))continue;a.addEventListener('click',()=>{q.value='';select.value=key;q.dispatchEvent(new Event('input',{bubbles:true}))})}
}
function createGroup(g){const s=node('section');s.id=g.key;s.setAttribute('data-guide-plus-group','');s.append(node('h2',g.icon+' '+g.title));if(['disaster','transport'].includes(g.key))s.append(node('p','現在の発令・開設・運行・供給状況は取得していません。最新の公式情報を優先してください。','warning'));if(g.key==='notices'){const a=node('a','承認済み地域情報・更新一覧 ›','action');a.href='updates.html';s.append(a)}root.append(s);return s}
function appendCard(s,x){const c=node('article',undefined,'card');c.setAttribute('data-guide-plus-card','');c.append(node('p',x.type,'tag'),node('h3',x.name),node('p',x.desc));const a=node('a',x.url.startsWith('https://www.city.inzai.lg.jp/')?'印西市公式 ↗':'運営者・情報提供者公式 ↗','action');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';c.append(a,node('p','出典確認：'+x.checkedOn+'／最新の利用条件は公式で確認','note'));s.append(c)}
function render(){root.querySelectorAll('[data-guide-plus-group]').forEach(n=>n.remove());root.querySelectorAll('[data-guide-plus-card]').forEach(n=>n.remove());const selected=select.value;let count=0;
 for(const g of extra){let s=findGroup(g.key);const rows=g.items.filter(x=>matches(q.value,g,x));if(!s&&rows.length)s=createGroup(g);if(!s)continue;for(const x of rows)appendCard(s,x);s.hidden=selected!=='all'&&selected!==g.key;if(!s.hidden)count+=Array.from(s.children).filter(n=>n.tagName==='ARTICLE').length}
 for(const key of order){const s=findGroup(key);if(s)root.append(s)}
 status.textContent='案内 '+count+'件／全'+total+'項目（医療・イベントの個別検索は別集計）';if(!count){const empty=node('p','条件に合う登録案内はありません。キーワードやカテゴリーを変更してください。','warning');empty.setAttribute('data-guide-plus-group','');root.append(empty)}}
q.addEventListener('input',render);select.addEventListener('change',render);render();
})();