import fs from 'node:fs';
function patch(index,browse,readme){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const date="2026-12-07";
 const desc="映画館。所在地は公式情報で確認（2026-12-07）。上映予定・料金・利用条件は劇場公式でご確認ください。";
 const list=[
 {id:"v09-008",title:"イオンシネマ千葉ニュータウン",area:"印西市",place:"印西市中央北3-2 イオンモール千葉ニュータウン3階",url:"https://www.aeoncinema.com/chiba/access/",oldPlace:"印西市中央北3-2"},
 {id:"v09-009",title:"USシネマ千葉ニュータウン",area:"印西市",place:"印西市牧の原2-2",url:"https://uscinemas.jp/category/chiban/",source:"https://uscinemas.jp/recruit-chiban/"},
 {id:"v20-059",title:"MOVIX柏の葉（ムービックス）",area:"柏市",place:"柏市若柴175 ららぽーと柏の葉4階",url:"https://www.smt-cinema.com/site/kashiwanoha/access.html",source:"https://mitsui-shopping-park.com/lalaport/kashiwa/shopguide/701034.html",oldPlace:"柏市若柴175 ららぽーと柏の葉内",oldUrl:"https://www.smt-cinema.com/sp/site/kashiwanoha/access.html"},
 {id:"v20-060",title:"TOHOシネマズ 柏（トーホー）",area:"柏市",place:"柏市大島田1丁目6-1 セブンパークアリオ柏3階",url:"https://www.tohotheater.jp/theater/077/access.html"},
 {id:"v20-150",title:"成田HUMAXシネマズ（ヒューマックス）",area:"成田市",place:"成田市ウイング土屋80 ヒューマックスパビリオン成田2階",url:"https://humax-cinema.co.jp/narita/info",oldPlace:"成田市",oldUrl:"https://www.nrtk.jp/theme/category/activity_sports.html"},
 {id:"funa26-d31b087afc854d",title:"TOHOシネマズ ららぽーと船橋",area:"船橋市",place:"船橋市浜町2-1-1 ららぽーとTOKYO-BAY西館3階",url:"https://www.tohotheater.jp/theater/018/access.html",oldPlace:"船橋市浜町2-1-1 西館3階",oldUrl:"https://mitsui-shopping-park.com/lalaport/tokyo-bay/shopguide/index.html"},
 {id:"cinema-20261207-yachiyo",title:"TOHOシネマズ 八千代緑が丘",area:"八千代市",place:"八千代市緑が丘1-1-1 公園都市プラザ2階",url:"https://www.tohotheater.jp/theater/028/access.html"},
 {id:"cinema-20261207-kinejun",title:"キネマ旬報シアター",area:"柏市",place:"柏市末広町1-1 柏高島屋ステーションモールS館1階",url:"https://kinejun-theater.com/address"},
 {id:"cinema-20261207-yukari",title:"シネマサンシャインユーカリが丘",area:"佐倉市",place:"佐倉市ユーカリが丘4-1-4 ユーカリプラザ5階",url:"https://www.cinemasunshine.co.jp/theater/yukarigaoka/",source:"https://town.yukarigaoka.jp/townguide/shinemasunshine/"}];
 function region(src,marker){const start=src.indexOf(marker)+marker.length;check(start>=marker.length,marker);const initial=src[start],close=initial==="["?"]":"}";let depth=0,quoted=false,escape=false;for(let i=start;i<src.length;i++){const c=src[i];if(quoted){if(escape)escape=false;else if(c==="\\")escape=true;else if(c==='"')quoted=false;continue}if(c==='"'){quoted=true;continue}if(c===initial)depth++;if(c===close&&!--depth)return {start,end:i+1,obj:JSON.parse(src.slice(start,i+1))}}throw Error("unclosed "+marker)}
 const a=region(index,"const data="),b=region(index,"const funa24="),c=region(index,"const extra62=");
 check(a.obj.length===2792&&b.obj.data.length===2165&&c.obj.length===17,"base count");
 const original=JSON.parse(JSON.stringify([...a.obj,...b.obj.data,...c.obj]));
 const mapQuery=x=>"千葉県 "+x.place+" "+x.title;
 function price(url){return {status:"candidate",adult:null,child:null,adultLabel:"未確認",childLabel:"未確認",basis:"鑑賞料金は劇場公式で確認してください。",extras:"未確認",parking:"未確認",extra:"unknown",url,note:"料金未確認。無料とはみなしません。",checked:date}}
 function fields(x){return {place:x.place,url:x.url,desc,sourceLabel:"所在地・公式情報確認（"+date+"）",mapQuery:mapQuery(x),addressKnown:true,cinemaAddressChecked:date,cinemaAddressSource:x.source||x.url}}
 for(const t of list.slice(0,6)){const x=[...a.obj,...b.obj.data].find(x=>x.id===t.id);check(x&&x.title===t.title,"record "+t.id);Object.assign(x,fields(t));if(x.linkOnly68)delete x.linkOnly68;if(x.outingAddress20)x.outingAddress20="住所掲載";if(x.id==="v09-009")x.price21={...x.price21,url:"https://uscinemas.jp/price-discount-chiban/"};if(x.sources)x.sources=[{label:"所在地・劇場公式",url:t.url},...x.sources.filter(z=>z.url!==t.url)];}
 for(const t of list.slice(6)){check(!original.some(x=>x.id===t.id||x.title===t.title),"duplicate new");a.obj.push({id:t.id,title:t.title,cat:"レジャー",icon:"",area:t.area,type:"spot",...fields(t),groups:{leisure:["映画館"],amenity:["雨の日でも遊べる場所"]},outingCity20:t.area,outingAddress20:"住所掲載",price21:price(t.url)});}
 let iout=index.slice(0,b.start)+JSON.stringify(b.obj)+index.slice(b.end);iout=iout.slice(0,a.start)+JSON.stringify(a.obj)+iout.slice(a.end);
 const counts=s=>s.replaceAll("全4,974件の登録情報","全4,977件の登録情報").replaceAll("登録4,974件（施設","登録4,977件（施設").replaceAll("全4,974件を横断検索","全4,977件を横断検索").replaceAll("すべて（4,974件）","すべて（4,977件）");
 iout=counts(iout);
 const aa=region(iout,"const data="),bb=region(iout,"const funa24="),cc=region(iout,"const extra62="),all=[...aa.obj,...bb.obj.data,...cc.obj],byid=new Map(all.map(x=>[x.id,x]));
 check(all.length===4977&&byid.size===4977,"updated count");
 const changed=original.filter(x=>JSON.stringify(x)!==JSON.stringify(byid.get(x.id))).map(x=>x.id);check(changed.length===6&&list.slice(0,6).every(x=>changed.includes(x.id)),"unexpected changed records");
 for(const x of original){check(byid.has(x.id),"lost record "+x.id);if(x.id!=="v09-009")check(JSON.stringify(x.price21)===JSON.stringify(byid.get(x.id).price21),"price changed "+x.id);}
 check(all.filter(x=>x.groups?.leisure?.includes("映画館")).length===9,"cinema total");
 let scriptCount=0;for(const m of iout.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/type=["'](?:application\/json|application\/ld\+json)/i.test(m[1])||!m[2].trim())continue;new Function(m[2]);scriptCount++;}
 const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const mapUrl=(t,dir=false)=>"https://www.google.com/maps/"+(dir?"dir/?api=1&amp;destination=":"search/?api=1&amp;query=")+encodeURIComponent(mapQuery(t));
 const anchor=(url,label)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${label}</a>`;
 const links=t=>`<div class="help-links">${anchor(esc(t.url),"劇場公式 ↗")}${t.source&&t.source!==t.url?anchor(esc(t.source),"所在地の公式確認元 ↗"):""}${anchor(mapUrl(t),"地図 ↗")}${anchor(mapUrl(t,true),"経路 ↗")}</div>`;
 const note='<p class="fee54notice">※掲載料金は調査時点の参考情報です。実際の料金・利用条件は、ご利用前に施設・店舗へ直接ご確認ください。</p>';
 const regular=t=>`<article class="directory-record"><strong>${esc(t.title)}</strong><div class="meta">${esc(t.place)} ｜ 映画館</div><p>${desc}</p>${links(t)}</article>`;
 const budget=t=>`<article class="directory-record l52card" data-l52id="${t.id}"><h3>${esc(t.title)}</h3><p class="l52small">${esc(t.place)}</p><div class="l52total">基本料金：未確認</div><p class="l52small">無料とはみなしません。追加費用・駐車料金：未確認。</p><p class="l52small">${desc}</p>${links(t)}${note}</article>`;
 const visits=Object.fromEntries(list.slice(0,6).map(t=>[t.id,0]));let usBudget="";
 let bout=browse.replace(/<article\b[^>]*>[\s\S]*?<\/article>/g,card=>{
 const t=list.slice(0,6).find(t=>card.includes(">"+t.title+"</h3>")||card.includes(">"+t.title+"</strong>"));if(!t)return card;visits[t.id]++;
 if(t.id==="v09-009"){if(card.includes('data-l52id="v09-009"')){check(!usBudget,"duplicate US budget");usBudget=budget(t);return ""}return regular(t);}
 if(t.oldPlace&&t.oldPlace!==t.place){const p=t.oldPlace;card=card.replaceAll(">"+p+"</p>",">"+t.place+"</p>").replaceAll(">"+p+"</div>",">"+t.place+"</div>").replaceAll(">"+p+" ｜ 映画館",">"+t.place+" ｜ 映画館");}
 if(t.oldUrl)card=card.replaceAll(t.oldUrl,t.url);
 card=card.replace(/https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=[^"]+/g,mapUrl(t)).replace(/https:\/\/www\.google\.com\/maps\/dir\/\?api=1&amp;destination=[^"]+/g,mapUrl(t,true));
 if(t.id==="v20-150")card=card.replaceAll("映画館。上映時刻・料金は最新の施設情報へ。 詳細住所は掲載元または地図で確認。距離は計算対象外。",desc);
 if(!card.includes(t.place))throw Error("browse address missing "+t.id);
 return card.replace("</article>",`<p class="source-note">所在地確認：${date}　${anchor(esc(t.source||t.url),"公式確認元 ↗")}</p></article>`);
 });
 check(Object.values(visits).every(n=>n>0)&&usBudget,"existing browse cards not found");
 function replaceOne(s,old,next){check(s.split(old).length===2,"marker "+old);return s.replace(old,next)}
 function section(s,title,number,addedHtml,delta){const m=`<summary>${title}（${number}件）</summary>`;const start=s.indexOf(m);check(start>=0&&s.indexOf(m,start+1)<0,"section "+m);const end=s.indexOf("</details>",start);check(end>start,"section close");const current=(s.slice(start,end).match(/<article\b/g)||[]).length;check(current+(addedHtml?delta:0)===number+delta,"section count "+title+" "+current);return s.slice(0,start)+`<summary>${title}（${number+delta}件）</summary>`+s.slice(start+m.length,end)+addedHtml+s.slice(end);}
 for(const [t,n] of [[list[6],24],[list[7],36],[list[8],29]])bout=section(bout,t.area,n,regular(t),1);
 bout=section(bout,"大人2,000円以上",6,"",-1);
 bout=section(bout,"その他の料金未確認",125,usBudget+list.slice(6).map(budget).join(""),4);
 bout=replaceOne(bout,"全380件","全383件");bout=counts(bout);
 for(const t of list){check(bout.includes(t.title)&&bout.includes(t.place),"browse missing "+t.id)}
 check((bout.match(/<article\b/g)||[]).length===(browse.match(/<article\b/g)||[]).length+6,"browse total article count");
 let rout=readme.replace("印西・周辺2,792件＋船橋2,165件＋子育て設備17件＝4,974件","印西・周辺2,795件＋船橋2,165件＋子育て設備17件＝4,977件").replace("施設・店舗等 4,896件","施設・店舗等 4,899件");
 check(rout!==readme&&rout.includes("4,977件"),"README count");
 rout+="\n## 2026-12-07 映画館所在地の更新\n既存6館の所在地を確認し、未登録3館を追加（映画館9館、全登録4,977件）。既存の施設データは削除していません。住所は個別の公式情報を基に事実のみを記載し、画像・文章は転載しません。料金未確認の新規3館は未確認として扱います。所在地確認日：2026-12-07。\n"+list.map(t=>`- ${t.title}：${t.place} — ${t.source||t.url}${t.source&&t.source!==t.url?" ／ 劇場："+t.url:""}`).join("\n")+"\n";
 return {index:iout,browse:bout,readme:rout,report:{records:all.length,unique:byid.size,cinemas:9,existingUpdated:changed.length,added:3,inlineScripts:scriptCount,staticCards:visits,staticAdded:6}};
}
const files=['index.html','browse.html','README.md'];
const result=patch(...files.map(p=>fs.readFileSync(p,'utf8')));
for(const [i,k] of ['index','browse','readme'].entries())fs.writeFileSync(files[i],result[k]);
console.log(JSON.stringify(result.report,null,2));
