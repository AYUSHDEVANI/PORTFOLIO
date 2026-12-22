from playwright.sync_api import sync_playwright
import sys
from pathlib import Path
Path('test-results').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch()
 p=b.new_page(reduced_motion='reduce',viewport=dict(width=1366,height=768))
 p.set_default_timeout(10000)
 p.add_init_script("localStorage.setItem('portfolio-theme','light')")
 urls=[]
 errors=[]
 p.on('request',lambda r:urls.append(r.url))
 p.on('pageerror',lambda e:errors.append(str(e)))
 for path in ['','/film']:
  p.goto(sys.argv[1]+path)
  p.wait_for_selector('canvas[data-frame="0"]')
  assert not p.locator('.theme-toggle,[data-theme],[data-palette]').count()
  assert p.evaluate('getComputedStyle(document.documentElement).colorScheme')=='dark'
  if not path:
   for w,h in [(1366,768),(390,844)]:
    p.set_viewport_size(dict(width=w,height=h))
    p.wait_for_timeout(200)
    for scene,n in zip(['home','about','skills','projects','experience','contact'],[0,79,278,365,398,575]):
     p.evaluate("id=>document.getElementById(id).scrollIntoView({behavior:'instant'})",scene)
     p.wait_for_selector(f'canvas[data-frame="{n}"]')
     p.screenshot(path=f'test-results/dark-{scene}-{w}.png')
     assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  else:
   p.click('button[data-toggle]')
   p.wait_for_function('Number(document.querySelector("canvas").dataset.frame)>8')
 assert not any('daylight' in u for u in urls)
 assert not errors,errors
 print('Passed dark-only checks')
 b.close()
