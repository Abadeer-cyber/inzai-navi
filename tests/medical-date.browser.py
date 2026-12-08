"""Chromium DOM smoke test. Requires Python Playwright and Chromium.
Run: python tests/medical-date.browser.py (or CHROMIUM_PATH=/path/to/chromium).
Uses local repository files; daily-updates.json is a deterministic fixture.
If guide-more.js is absent in a partial checkout, only that independent script is stubbed.
"""
from pathlib import Path
from datetime import datetime, timezone
import os, json, shutil
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
FIXTURE = {'schemaVersion': 1, 'updatedOn': '2026-12-09', 'entries': [{
    'id': 'test-1', 'publishedOn': '2026-12-08', 'checkedOn': '2026-12-09',
    'sourceUrl': 'https://example.invalid/event', 'rightsUrl': 'https://example.invalid/rights',
    'category': 'イベント・お祭り', 'startsOn': '2026-12-09', 'endsOn': '2027-01-05',
    'title': '検証用イベント', 'town': '印西市'}]}

def load_page(page):
    # The sandbox disables browser navigation. Execute the actual scripts in the real DOM
    # in the same deferred order, with only the external fetch response replaced.
    import re
    html = (ROOT/'guide.html').read_text(encoding='utf-8')
    scripts = []
    def collect(m):
        name = m.group(1).split('?')[0]
        f = ROOT / name
        if f.exists(): scripts.append(f.read_text(encoding='utf-8'))
        elif name == 'guide-more.js': scripts.append('/* independent guide-more script absent in partial checkout */')
        else: raise FileNotFoundError(f)
        return ''
    html = re.sub(r'<script src="([^"]+)" defer></script>', collect, html)
    assert len(scripts)==3, 'deferred script order changed'
    fixture='globalThis.fetch=async (url)=>{if(url!=="daily-updates.json")throw Error("unexpected fetch");return {ok:true,json:async()=>('+json.dumps(FIXTURE)+')}};'
    page.set_content(html.replace('</body>', ''.join('<script>'+code+'</script>' for code in [fixture,*scripts])+'</body>'))

def at(s):
    return datetime.fromisoformat(s.replace('Z','+00:00'))

def run(browser):
    checks = 0
    def check(condition, msg):
        nonlocal checks
        assert condition, msg
        checks += 1
        print(f'ok {checks} - {msg}')
    context = browser.new_context(timezone_id='America/Los_Angeles', viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    page = context.new_page(); errors=[]; page.on('pageerror', lambda e: errors.append(str(e)))
    page.clock.install(time=at('2026-12-08T21:34:00Z'))
    load_page(page); page.locator('#es').wait_for()
    page.wait_for_function("document.getElementById('es').textContent.includes('1件')", timeout=3000)
    status=lambda:page.locator('#ms').inner_text()
    info=lambda:page.locator('#m-date-info').inner_text()
    cards=lambda:page.locator('#mr article').all_text_contents()
    setdate=lambda d: (page.select_option('#m-mode','date'),page.fill('#m-date',d))
    check('2026-12-09' in info() and '該当 2件' in status(), '今日：端末が米国時間でも日本の12/9（水）・2件')
    check(page.locator('#day').is_disabled() and page.locator('#m-date').is_disabled(), '日付指定と曜日指定の競合防止')
    check(page.locator('#guide-groups article:not([data-guide-plus-card])').count()==30, '既存の地域案内30項目を維持')
    check('検証用イベント' in page.locator('#er').inner_text(), '既存イベント検索が動作（固定検証データ）')
    page.select_option('#m-mode','tomorrow'); check('2026-12-10' in info() and '該当 4件' in status(), '明日：12/10（木）の4件')
    setdate('2026-12-30');check('該当 0件' in status() and '休診 4' in status() and not cards(), '12/30は休診4施設を該当結果から除外')
    page.check('#m-excluded'); check(len(cards())==4 and all('休診' in c and '日付別の公式発表' in c for c in cards()), '対象外表示で休診の根拠・公式リンクを4施設に表示')
    check(all('診療時間：' not in c for c in cards()), '休診枠には通常診療時間を表示しない')
    setdate('2026-12-29'); page.fill('#mq','内野'); page.uncheck('#m-excluded'); page.select_option('#period','0');
    check('該当 1件' in status() and '受付時間：08:15–11:30' in cards()[0] and '診療時間：未確認' in cards()[0], '内野12/29午前は受付のみ明記')
    page.select_option('#period','1');check('該当 0件' in status(), '内野12/29午後は除外')
    page.fill('#mq','牧の里'); setdate('2026-12-19'); page.select_option('#period','0');
    check('短縮 1' in status() and '終了 11:00' in cards()[0] and '受付時間：未確認' in cards()[0], '短縮診療と受付時間を区別')
    page.fill('#mq','コスモス');setdate('2026-12-13');page.select_option('#period','0');
    check('該当 0件' in status() and '条件付き 1' in status(), '隔週日曜を既定で除外')
    page.check('#conditional');check('該当 1件' in status() and '条件付き・日付別要確認' in cards()[0], '条件付きの明示を伴って表示')
    page.select_option('#period','1');check('該当 0件' in status() and '一般外来対象外 1' in status(), '完全予約の土日午後は一般外来対象外')
    page.fill('#mq','');page.select_option('#period','all');page.uncheck('#conditional');setdate('2027-01-11');
    check('祝日・休日' in info() and '休診 4' in status(), '祝日優先（通常月曜から休診へ）')
    setdate('2027-01-04');check('該当 3件' in status(), '年始再開・大久保のみ休診')
    setdate('2026-12-10');page.select_option('#m-booking','withoutAdvance');
    check('該当 3件' in status() and all('コスモス' not in c for c in cards()), '事前予約なしで来院可能な施設のフィルター')
    page.select_option('#m-booking','sameDay');check('該当 2件' in status() and any('牧の里' in c for c in cards()), '当日順番予約の開始日・予約条件')
    page.select_option('#m-booking','any');setdate('2028-01-03');check('未確認 4' in status() and '該当 0件' in status(), '未公表祝日年は検索該当としない')
    page.fill('#m-date','');check('検索日未指定' in status() and not cards(), '空欄の日付で曜日検索に戻らない')
    page.select_option('#m-mode','weekday');page.select_option('#day','2');
    check(page.locator('#day').is_enabled() and '該当 2件' in status() and '通常の曜日検索' in info(), '従来の曜日検索を維持・日付検索と区別')
    page.select_option('#m-mode','today');page.clock.set_fixed_time(at('2026-12-29T14:59:59Z'));page.evaluate("window.dispatchEvent(new Event('focus'))")
    check('2026-12-29' in info(), '日本時間23:59:59（米国端末）')
    page.clock.set_fixed_time(at('2026-12-29T15:00:00Z'));page.evaluate("window.dispatchEvent(new Event('focus'))")
    check('2026-12-30' in info() and '該当 0件' in status(), '00:00:00の日付切替と検索再実行')
    page.select_option('#m-mode','tomorrow');page.clock.set_fixed_time(at('2026-12-31T14:59:59Z'));page.evaluate("window.dispatchEvent(new Event('focus'))")
    check('2027-01-01' in info(), '年越し直前の明日')
    page.clock.set_fixed_time(at('2026-12-31T15:00:00Z'));page.evaluate("window.dispatchEvent(new Event('focus'))")
    check('2027-01-02' in info(), '年越し直後の明日')
    setdate('2026-12-30');page.clock.set_fixed_time(at('2027-01-01T15:00:00Z'));page.evaluate("window.dispatchEvent(new Event('focus'))")
    check('2026-12-30' in info() and '休診 4' in status(), '任意の日付は日付更新後も保持')
    check(not errors, 'ブラウザーの実行例外なし')
    check(page.evaluate('document.documentElement.scrollWidth <= innerWidth'), '390px幅で横スクロールなし')
    context.close()
    for tz in ['Asia/Tokyo','UTC']:
        ctx=browser.new_context(timezone_id=tz); p=ctx.new_page()
        p.clock.set_fixed_time(at('2026-12-29T15:00:00Z'));load_page(p);
        check('2026-12-30' in p.locator('#m-date-info').inner_text() and '該当 0件' in p.locator('#ms').inner_text(), f'{tz} の端末でも同じ日本時間判定');ctx.close()
    print(f'{checks} checks passed; guide-more.js present={ (ROOT / "guide-more.js").exists() }; daily-updates.json fixture')

if __name__ == '__main__':
    with sync_playwright() as p:
        executable=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('google-chrome')
        browser=p.chromium.launch(executable_path=executable, headless=True, args=['--no-sandbox'])
        try: run(browser)
        finally: browser.close()
