/* 印西ナビ アクセス解析（任意）。測定IDが空なら外部解析通信なし。 */
(function(){
'use strict';
const MEASUREMENT_ID = "G-072MPT51M5";
const key='inzai-navi-analytics-consent-v1';
const configured=/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID);let consent='unset',started=false,loaded=false;
try{consent=localStorage.getItem(key)||'unset';}catch(e){}
const selector='[data-analytics-status]';
function status(){for(const n of document.querySelectorAll(selector))n.textContent=!configured?'アクセス解析：未設定（外部解析通信なし）':consent==='granted'?(loaded?'アクセス解析：同意済み・有効':'アクセス解析：同意済み・読み込み中／通信環境に依存'):'アクセス解析：無効（同意するまで計測しません）';for(const b of document.querySelectorAll('[data-analytics-allow]'))b.disabled=!configured||consent==='granted';}
function enable(){if(!configured||consent!=='granted')return;window['ga-disable-'+MEASUREMENT_ID]=false;if(started){if(loaded){window.gtag('consent','update',{analytics_storage:'granted'});status()}return;}started=true;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 const src=document.createElement('script');src.async=true;src.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(MEASUREMENT_ID);
 src.onload=()=>{loaded=true;if(consent!=='granted'){status();return;}window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});window.gtag('js',new Date());window.gtag('config',MEASUREMENT_ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_title:'印西ナビ'});window.gtag('event','page_view',{page_location:location.origin+location.pathname,page_title:'印西ナビ'});status();};
 src.onerror=()=>{started=false;loaded=false;for(const n of document.querySelectorAll(selector))n.textContent='アクセス解析：通信に失敗しました。サイトの利用には影響ありません。';};document.head.append(src);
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
