/* 印西ナビ 詳細アクセス解析（任意）。測定IDが空ならGoogle解析通信なし。 */
(function(){
'use strict';
const MEASUREMENT_ID = "G-072MPT51M5";
const key='inzai-navi-analytics-consent-v1';
const configured=/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID);let consent='unset',started=false,loaded=false;
try{consent=localStorage.getItem(key)||'unset';}catch(e){}
const selector='[data-analytics-status]';
function status(){for(const n of document.querySelectorAll(selector))n.textContent=!configured?'詳細解析（Google）：未設定（外部解析通信なし）':consent==='granted'?(loaded?'詳細解析（Google）：同意済み・有効':'詳細解析（Google）：同意済み・読み込み中／通信環境に依存'):'詳細解析（Google）：無効（同意するまで計測しません）';for(const b of document.querySelectorAll('[data-analytics-allow]'))b.disabled=!configured||consent==='granted';}
function enable(){if(!configured||consent!=='granted')return;window['ga-disable-'+MEASUREMENT_ID]=false;if(started){if(loaded){window.gtag('consent','update',{analytics_storage:'granted'});status()}return;}started=true;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 const src=document.createElement('script');src.async=true;src.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(MEASUREMENT_ID);
 src.onload=()=>{loaded=true;if(consent!=='granted'){status();return;}window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});window.gtag('js',new Date());window.gtag('config',MEASUREMENT_ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_title:'印西ナビ'});window.gtag('event','page_view',{page_location:location.origin+location.pathname,page_title:'印西ナビ'});status();};
 src.onerror=()=>{started=false;loaded=false;for(const n of document.querySelectorAll(selector))n.textContent='詳細解析（Google）：通信に失敗しました。サイトの利用には影響ありません。';};document.head.append(src);
}
function setConsent(next){consent=next;try{localStorage.setItem(key,next)}catch(e){}if(configured){window['ga-disable-'+MEASUREMENT_ID]=next!=='granted';if(next==='granted')enable();else {if(typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});try{for(const raw of document.cookie.split(';')){const name=raw.split('=')[0].trim();if(/^_ga(?:_|$)/.test(name)){document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';document.cookie=name+'=; Max-Age=0; path=/; domain='+location.hostname+'; SameSite=Lax';}}}catch(e){}}}status()}
if(configured)window['ga-disable-'+MEASUREMENT_ID]=true;
for(const b of document.querySelectorAll('[data-analytics-allow]'))b.addEventListener('click',()=>setConsent('granted'));
for(const b of document.querySelectorAll('[data-analytics-deny]'))b.addEventListener('click',()=>setConsent('denied'));
status();enable();
})();

/* 印西ナビ：更新情報ページへの入口（既存のアクセス解析とは独立、同一オリジンのみ）。 */
(function(){
 'use strict';
 if(document.getElementById('daily-updates-app')||document.querySelector('script[data-daily-updates-loader]'))return;
 if(!document.querySelector('.release100'))return;
 const a=document.createElement('script');a.src='daily-updates.js';a.defer=true;a.setAttribute('data-daily-updates-loader','');document.head.appendChild(a);
})();

/* 印西ナビ：クッキーを使わない基本統計（既存のGoogle解析と分離）。 */
(function(){
 'use strict';
 const KEY='inzai-navi-basic-analytics-v1',LEGACY='inzai-navi-analytics-consent-v1';
 const HOST='abadeer-cyber.github.io';
 const TOKEN='d55fb6240c964c51be4d34d4871be09f';
 const SCRIPT='https://static.cloudflareinsights.com/beacon.min.js';
 const POLICY='https://www.cloudflare.com/privacypolicy/';
 const DETAILS='https://developers.cloudflare.com/web-analytics/get-started/rum-beacon/';
 const NOTICE='閲覧数・訪問数・ページ表示性能の把握と改善のため、基本計測（Cloudflare Web Analytics）を初期状態で利用します。計測用クッキーや個人を識別する追跡は使用しません。詳細解析（Google）は任意の同意制です。';
 const TRANSFER='送信先：Cloudflare, Inc.（米国）。閲覧ページのパス、参照元、端末・ブラウザ等の情報、ページ表示性能を集計します。通信時に接続元IPアドレスが処理されますが、提供元によると保存されません。基本計測が有効なページでは、参照元ヘッダーをサイトのオリジン（ドメイン等）だけに制限し、ページのパスや検索文字列をヘッダーで送信しません。当サイトは検索語・現在地・お気に入りを独自に送信しません。停止設定のみ端末内に保存します。';
 let started=false,loaded=false,failed=false,changed=false;
 function read(){try{return {ok:true,pref:localStorage.getItem(KEY),legacy:localStorage.getItem(LEGACY)}}catch{return {ok:false,pref:null,legacy:null}}}
 function signal(){return navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1'}
 function production(){return location.protocol==='https:'&&location.hostname===HOST&&/^\/inzai-navi\/(?:index\.html|browse\.html|updates\.html)?$/.test(location.pathname)}
 function enabled(){const s=read();return s.ok&&!signal()&&s.pref!=='off'&&(s.pref==='on'||s.legacy!=='denied')}
 function el(tag,text){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n}
 function link(text,url){const n=el('a',text);n.href=url;n.target='_blank';n.rel='noopener noreferrer';return n}
 function status(){
  const msg=!production()?'基本計測：開発・対象外の環境では送信しません。':signal()?'基本計測：ブラウザーの追跡拒否設定により停止。':!read().ok?'基本計測：設定の保存先にアクセスできないため停止。':changed?(enabled()?'基本計測：次回読み込みから有効。':'基本計測：次回読み込みから停止。現在のページでの送信は取り消せません。'):!enabled()?'基本計測：停止中。':failed?'基本計測：計測用ファイルの読み込みに失敗しました（サイトの利用に影響はありません）。':loaded?'基本計測：計測コード読み込み済み（集計の受信成功は管理画面で確認してください）。':started?'基本計測：読み込み中。':'基本計測：有効。';
  document.querySelectorAll('[data-basic-status]').forEach(n=>n.textContent=msg);
  document.querySelectorAll('[data-basic-off]').forEach(n=>n.disabled=!enabled());
  document.querySelectorAll('[data-basic-on]').forEach(n=>n.disabled=enabled()||signal()||!read().ok);
 }
 function set(value){try{localStorage.setItem(KEY,value);changed=true}catch{failed=true}status()}
 function controls(full){const box=el('div');box.setAttribute('data-basic-controls','');box.style.cssText='margin:.7rem 0;font-size:.88rem;line-height:1.55;overflow-wrap:anywhere';
  box.append(el('p',full?NOTICE:'基本アクセス統計（Cloudflare）を利用します。計測用クッキーによる追跡は行いません。'));
  if(full)box.append(el('p',TRANSFER));const p=el('p');p.append(link('Cloudflareのプライバシー方針',POLICY),document.createTextNode(' ／ '),link('収集する情報の説明',DETAILS));box.append(p);
  const state=el('p');state.setAttribute('data-basic-status','');state.setAttribute('role','status');box.append(state);
  const off=el('button','基本計測を停止');off.type='button';off.className='quick';off.setAttribute('data-basic-off','');off.addEventListener('click',()=>set('off'));
  const on=el('button','基本計測を再開');on.type='button';on.className='quick';on.setAttribute('data-basic-on','');on.addEventListener('click',()=>set('on'));
  box.append(off,document.createTextNode(' '),on);
  box.append(el('p','設定変更は次のページ読み込みから適用されます。停止してもサイトは利用できます。'));
  return box;
 }
 function init(){
  if(document.querySelector('[data-basic-controls]'))return;
  const settings=[...document.querySelectorAll('details.release100-analytics .legal58body')];
  const updates=document.querySelector('section[aria-label="アクセス解析設定"]');if(updates)settings.push(updates);
  if(!settings.length)return;
  settings.forEach(box=>{
   const statusNode=box.querySelector('[data-analytics-status]');
   if(statusNode){const p=el('p','詳細解析（Google Analytics 4）：利用者が同意した場合に限り動作します。');statusNode.before(p)}
   for(const p of box.querySelectorAll('p')){if(p.textContent.startsWith('測定識別子が設定され、利用者が同意した場合に限り'))p.textContent=p.textContent.replace('測定識別子が設定され、利用者が同意した場合に限り','詳細解析は測定識別子が設定され、利用者が同意した場合に限り');else if(p.textContent.startsWith('同意した場合に限り、既存の印西ナビのアクセス解析'))p.textContent=p.textContent.replace('既存の印西ナビのアクセス解析','詳細解析（Google）')}
   box.prepend(controls(true));
  });
  document.querySelectorAll('[data-analytics-allow]').forEach(b=>b.textContent='詳細解析に同意する');
  document.querySelectorAll('[data-analytics-deny]').forEach(b=>{b.textContent='すべての解析を拒否・停止';b.addEventListener('click',()=>set('off'))});
  document.querySelectorAll('details.legal58detail').forEach(d=>{
   if(d.querySelector('summary')?.textContent.trim()!=='個人情報保護方針')return;
   for(const p of d.querySelectorAll('p')){if(p.textContent.includes('アクセス解析は測定識別子を設定し、利用者が同意した場合に限って動作します。')){
    p.textContent=p.textContent.replace('アクセス解析は測定識別子を設定し、利用者が同意した場合に限って動作します。','詳細解析（Google）は利用者が同意した場合に限って動作します。');
    const extra=el('p',NOTICE+' '+TRANSFER+' 計測を停止・再開するにはアクセス解析設定をご利用ください。 ');extra.append(link('提供元の方針',POLICY),document.createTextNode(' ／ '),link('収集情報',DETAILS));p.after(extra);break;
   }}
  });
  // Basic analytics controls remain in the existing lower-page settings only.
  status();
  if(!production()||!enabled()||document.querySelector('script[data-inzai-basic-beacon]'))return;
  // Cloudflare manual snippet: keep the canonical URL and site-token data attribute.
  // Its collector may require Referer; disclose only the origin, never the path/query.
  let ref=document.querySelector('meta[name="referrer" i]');
  const previous=ref?ref.getAttribute('content'):null;
  const created=!ref;
  if(created){ref=document.createElement('meta');ref.name='referrer';}
  ref.content='strict-origin';
  if(created)document.head.appendChild(ref);
  function restoreReferrer(){
   if(created)ref.remove();
   else if(previous===null)ref.removeAttribute('content');
   else ref.setAttribute('content',previous);
  }
  const script=document.createElement('script');
  // Classic script loader (Cloudflare's documented SPA-disabled snippet).
  // Do not use a module or an explicit crossOrigin attribute for this classic script.
  script.async=true;
  script.referrerPolicy='strict-origin';
  script.src=SCRIPT;
  script.setAttribute('data-cf-beacon',JSON.stringify({token:TOKEN,spa:false}));
  script.setAttribute('data-inzai-basic-beacon','');
  script.onload=()=>{loaded=true;status()};
  script.onerror=()=>{failed=true;restoreReferrer();status()};
  started=true;status();document.body.append(script);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* 暮らし・地域ガイド入口：既存の解析とは独立。 */
(function(){'use strict';if(!document.querySelector('.release100')||document.querySelector('script[data-local-guide-loader]'))return;const s=document.createElement('script');s.src='guide-entry.js';s.defer=true;s.setAttribute('data-local-guide-loader','');document.head.appendChild(s)})();
