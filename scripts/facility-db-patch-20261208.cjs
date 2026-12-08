// 施設DB更新候補 2026-12-08。既定は読み取り・検証のみ。
// node scripts/facility-db-patch-20261208.cjs
// node scripts/facility-db-patch-20261208.cjs --apply
// 未統合のバス時刻表PRとの競合確認・ブラウザー確認を行ってからコミットすること。
"use strict";
const fs=require("node:fs");
const path=require("node:path");
function prepare(idx,br,readme){
const g="https://www.gongcha.co.jp/",gp="https://prtimes.jp/main/html/rd/p/000000460.000048503.html",u="https://www.city.inzai.lg.jp/0000018796.html",p="https://uscinemas.jp/price-discount-chiban/",i="https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/shop/chibanewtown/",gin="https://cyp-jp.com/news/post-13383/",kid="https://www.kids-21.co.jp/information/openinfo/20261204/",get="https://getchuu.com/shops/makinohara/",silver="https://stores.gindaco.com/detail/1011154/";
const d="2026-12-08",notice="※掲載料金は調査時点の参考情報です。実際の料金・利用条件は、ご利用前に施設・店舗へ直接ご確認ください。";
const title="銀だこハイボール酒場 柏西口店",place="柏市旭町1-4-19 吉野ビル1階",desc="公式店舗案内：平日16:00～23:00、土日祝12:00～23:00。ラストオーダーは閉店30分前。営業・料金は利用前に公式で確認。",status="公式店舗情報確認・当日の営業保証なし",id="daily26-20261208-gindaco-kashiwa";
const oldG="2026年12月1日開店との地域開店情報。イオンモール船橋内。営業・商品価格は施設・店舗公式で確認。",newG="事業者公式発表：2026年12月1日開店。イオンモール船橋1階、10:00～21:00。営業・商品価格は利用前に公式で確認。";
const oldC="市公式：パスポート窓口は2026年12月25日16:30で終了、2027年1月4日から牧の原出張所へ移管予定。他の窓口業務は公式案内を確認。",newC="受付：平日・第1、第3土曜9:00～16:30（日曜・祝日・年末年始を除く）。土曜は取扱業務が異なる。旅券窓口は2026年12月25日16:30終了、2027年1月4日から牧の原出張所へ移管予定。";
const oldI="印西市中央北3-2 イオンモール3階。2026/12/10開店予定。予定日以降も公式確認までは通常営業一覧へ追加しない。",newI="印西市中央北3-2 イオンモール3階。既存告知の2026/12/10開店予定を維持。公式店舗案内の営業時間は10:00～20:00。開店・当日の営業は別途確認し、通常営業一覧には追加しない。";
const basis="通常鑑賞1人。一般2,000円、小中高生1,000円、3歳以上幼児1,000円（作品により2歳以上）。大学生1,500円・60歳以上1,400円。証明書等の条件は公式へ。";
const extra="3Dは＋300円、メガネ代別途200円（クリップオン600円）。IMAXは＋600円、4DXは＋1,100円。3D併用・特別興行等は公式案内を確認。";
const a=(url,label)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${label} ↗</a>`;
const entry=(label,body,url)=>`<div class="audit36-entry"><strong>${label}</strong><p>${body}</p>${a(url,"公式情報")}</div>`;
const notices="<h4>追加照合：開店・開設予定（12月8日）</h4>"+entry("開設予定｜ミライノバKids（キッズ）印西校","2027年4月1日開設予定の学童。対象は新小学1～6年生。印西市中央北3-2、イオンモール千葉ニュータウン シネマ・スポーツ棟1階。12月19日に保護者説明会予定。",kid)+entry("開店予定｜炭火焼鳥 銀座惣菜店 イオンモール千葉ニュータウン店","2026年12月17日開店予定。印西市中央北3-2、イオンモール千葉ニュータウン1階。持ち帰りの焼き鳥専門店。",gin)+entry("開店情報｜GETCHUU！（ゲッチュー）印西牧の原店","印西市牧の原1-3 牧の原モア内。公式サイトは2026年12月開店予定と掲載。正式な開店日・現在の営業状況は未確認。",get);
const record={id,title,cat:"グルメ",icon:"",place,area:"柏市",desc,url:silver,type:"spot",groups:{gourmet:["居酒屋"]},sourceLabel:"事業者公式店舗案内",mapQuery:`千葉県 ${place} ${title}`,checked:d,addressKnown:true,audit36:{label:status,date:d,noOpen:false},foodStatus:"official",foodStatusLabel:status};
function assert(x,m){if(!x)throw Error(m)}
function rep(s,old,nw,count){let n=s.split(old).length-1;assert(n===count,`expected ${count}, got ${n}: ${old.slice(0,80)}`);return s.split(old).join(nw)}
function arr(src,tag){let a=src.indexOf(tag)+tag.length;assert(a>=tag.length,"missing "+tag);let depth=0,q=false,esc=false;for(let j=a;j<src.length;j++){let c=src[j];if(q){if(esc)esc=false;else if(c==="\\")esc=true;else if(c==='"')q=false;}else if(c==='"')q=true;else if(c==='['||c==='{')depth++;else if(c===']'||c==='}'){if(--depth===0)return JSON.parse(src.slice(a,j+1));}}throw Error("parse failed")}
function changeRecord(s,tag,recordId,fn){let orig=arr(s,tag).filter(z=>z.id===recordId);assert(orig.length===1,"id missing/duplicate "+recordId);return rep(s,JSON.stringify(orig[0]),JSON.stringify(fn(orig[0])),1)}
function mutateAudit(s){s=rep(s,oldI,newI,1);s=rep(s,'<a href="https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/" rel="noopener noreferrer" target="_blank">根拠・公式／掲載元 ↗</a>',`<a href="${i}" rel="noopener noreferrer" target="_blank">根拠・公式／掲載元 ↗</a>`,1);return rep(s,"<h4>追加照合：新店・閉店・移転（12月4日）</h4>",notices+"<h4>追加照合：新店・閉店・移転（12月4日）</h4>",1)}
function parseAll(s){return [...arr(s,"const data="),...arr(s,'const funa24={"data":'),...arr(s,"const extra62=")]}
let before=parseAll(idx);assert(before.length===4977&&new Set(before.map(x=>x.id)).size===4977,"baseline count");
assert(!before.some(x=>x.id===id||x.title===title),"new store duplicate");
idx=mutateAudit(idx);idx=changeRecord(idx,"const data=","v14-f219a0e69014",x=>({...x,desc:newC,checked:d,audit36:{...x.audit36,label:"窓口時間確認・旅券窓口移管予定",date:d}}));
idx=changeRecord(idx,"const data=","v09-009",x=>({...x,price21:{...x.price21,status:"verified",adult:2000,child:1000,adultLabel:"2,000円",childLabel:"1,000円",basis,extras:extra,parking:"未確認",extra:"yes",url:p,note:"特別興行・割引・追加料金の条件は公式で確認。",checked:d}}));
idx=changeRecord(idx,'const funa24={"data":',"funa27-03bd6298cc2a41",x=>({...x,place:"船橋市山手1-1-8 イオンモール船橋1階",url:g,sources:[{label:"ゴンチャ公式",url:g},{label:"事業者発表",url:gp},{label:"イオンモール船橋公式店舗一覧",url:"https://www.aeon.jp/sc/funabashi/shop/"}],sourceLabel:"事業者公式発表",desc:newG,checked:d,audit36:{...x.audit36,label:"12月1日開店・事業者公式確認",date:d}}));
idx=rep(idx,'const data=[','const data=['+JSON.stringify(record)+',',1);idx=rep(idx,"4,977","4,978",8);
let after=parseAll(idx);assert(after.length===4978&&new Set(after.map(x=>x.id)).size===4978,"after count");let am=new Map(after.map(x=>[x.id,x]));let changed=before.filter(x=>JSON.stringify(x)!==JSON.stringify(am.get(x.id))).map(x=>x.id).sort();assert(changed.join(",")===["funa27-03bd6298cc2a41","v09-009","v14-f219a0e69014"].sort().join(","),"unexpected edits "+changed);
br=mutateAudit(br);
br=rep(br,oldC,newC,2);br=rep(br,"旅券窓口移管予定・他業務は公式確認｜2026/12/4","窓口時間確認・旅券窓口移管予定｜2026/12/8",2);
br=rep(br,oldG,newG,2);br=rep(br,'12月1日開店報道・要確認｜2026/12/4　<a href="https://funabashi-tsushin.com/openclosed"','12月1日開店・事業者公式確認｜2026/12/8　<a href="'+g+'"',2);
br=rep(br,'<h3>ゴンチャ（イオンモール船橋）</h3></div><p class="audit36-status">12月1日開店・事業者公式確認｜2026/12/8　<a href="'+g+'" rel="noopener noreferrer" target="_blank">根拠・最新情報 ↗</a></p><p class="funa-muted24">船橋市山手1-1-8</p>','<h3>ゴンチャ（イオンモール船橋）</h3></div><p class="audit36-status">12月1日開店・事業者公式確認｜2026/12/8　<a href="'+g+'" rel="noopener noreferrer" target="_blank">根拠・最新情報 ↗</a></p><p class="funa-muted24">船橋市山手1-1-8 イオンモール船橋1階</p>',2);
const newcard=`<details class="audit36-new-list" open=""><summary>2026/12/8 新規追加（1件）</summary><div class="cards"><article class="directory-record audit36-new" data-audit36-id="${id}"><strong>${title}</strong><div class="meta">${place}</div><p class="audit36-status">${status}｜2026/12/8</p><p>${desc}</p><div class="help-links">${a(silver,"公式情報")}<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(place+" "+title)}" rel="noopener noreferrer" target="_blank">地図</a></div></article></div></details>`;
let anchors=[...br.matchAll(/<details class="audit36-new-list" open=""><summary>2026\/12\/4 追加照合分（(?:1|7)件）<\/summary><div class="cards"><article class="directory-record audit36-new" data-audit36-id="audit37-4d657feeb181d3">/g)];assert(anchors.length===3,"static anchors");for(let m of anchors.reverse())br=br.slice(0,m.index)+newcard+br.slice(m.index);
let card=br.match(/<article class="directory-record l52card" data-l52id="v09-009">[\s\S]*?<\/article>/g);assert(card?.length===1,"price card");
let pc=card[0].replace('<div class="l52total">基本料金：未確認</div><p class="l52small">無料とはみなしません。追加費用・駐車料金：未確認。</p>',`<div class="l52total">大人：2,000円 ／ 小学生：1,000円</div><p class="l52small">利用条件：${basis}</p><p class="l52small">追加費用：${extra}</p><p class="l52small">駐車場：未確認</p><p class="l52small">料金確認日：${d}</p>`).replace('<div class="help-links">',`<div class="help-links">${a(p,"料金掲載元")}`);assert(pc.includes(notice)&&pc.includes(p)&&!pc.includes("基本料金：未確認"),"price content");
br=rep(br,card[0],"",1);br=rep(br,"<summary>その他の料金未確認（129件）</summary>","<summary>その他の料金未確認（128件）</summary>",1);br=rep(br,"<summary>大人2,000円以上（5件）</summary>","<summary>大人2,000円以上（6件）</summary>"+pc,1);
br=rep(br,"4,977","4,978",2);
assert((br.match(new RegExp(id,"g"))||[]).length===3,"static count");assert((br.match(/data-l52id="v09-009"/g)||[]).length===1,"price unique");
for(const url of [silver,kid,gin,get,i,g,u,p])assert(idx.includes(url)&&br.includes(url),"source missing "+url);
assert(![record,notices,newI,newG,newC,pc].map(x=>typeof x==="string"?x:JSON.stringify(x)).join("").match(/(?:070|080|090)[- ]?\d{4}[- ]?\d{4}/),"mobile number");
readme+=`\n\n## 2026-12-08 登録情報更新（承認候補）\n- 既存4,977件を維持し銀だこハイボール酒場 柏西口店を1件追加（2,796＋2,165＋17＝4,978件）。既存識別子の削除・重複なし。\n- ゴンチャ（イオンモール船橋）は既存IDを維持し公式発表・所在地・営業時間を更新。中央駅前出張所の受付時間とUSシネマ千葉ニュータウンの通常鑑賞料金を公式確認。\n- 一番くじ公式ショップの開店予定告知を更新。ミライノバKids（キッズ）印西校、炭火焼鳥 銀座惣菜店、GETCHUU！（ゲッチュー）印西牧の原店は告知のみ（登録総数に加算しない）。当日の営業は公式案内で確認。\n- 確認日：2026-12-08。公式出典・料金注意書きを維持。実機確認とバス時刻表PRとの競合確認は別途実施。\n`;
return {files:{"index.html":idx,"browse.html":br,"README.md":readme},report:{before:before.length,after:after.length,existingRemoved:0,duplicateIds:0,changed,staticNewCards:3,priceCardMoved:true,linksChecked:8}};
}

if(require.main===module){
  const args=process.argv.slice(2);
  if(args.some(x=>x!=="--apply")||args.length>1){console.error("Usage: node scripts/facility-db-patch-20261208.cjs [--apply]");process.exit(2);}
  const root=path.resolve(__dirname,"..");
  const names=["index.html","browse.html","README.md"];
  try {
    const originals=names.map(n=>fs.readFileSync(path.join(root,n),"utf8"));
    const out=prepare(...originals);
    console.log(JSON.stringify(out.report,null,2));
    if(args.includes("--apply")){
      const written=[];
      try{
        for(const n of names){fs.writeFileSync(path.join(root,n+".facility-db-tmp"),out.files[n],{flag:"wx"});written.push(n);}
        for(const n of names)fs.renameSync(path.join(root,n+".facility-db-tmp"),path.join(root,n));
      }catch(e){for(const n of written){const tmp=path.join(root,n+".facility-db-tmp");if(fs.existsSync(tmp))fs.unlinkSync(tmp);else fs.writeFileSync(path.join(root,n),originals[names.indexOf(n)]);}throw e;}
      console.log("Applied to working tree only; review git diff and do not merge without browser tests.");
    }else console.log("Dry run: no files changed.");
  }catch(e){console.error("Aborted: "+e.message);process.exitCode=1;}
}
module.exports={prepare};
