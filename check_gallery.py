from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for w,h in [(1280,720),(390,844),(320,620),(844,390),(1024,768)]:
  p=b.new_page(viewport=dict(width=w,height=h))
  p.on('pageerror',lambda e:print('error',e))
  p.set_default_timeout(4500)
  p.goto(sys.argv[1]+'/#projects')
  p.wait_for_selector('canvas[data-frame="365"]')
  p.wait_for_timeout(700)
  print(w,p.locator('.plate').bounding_box(),p.eval_on_selector('#projects .copy','e=>e.scrollHeight-e.clientHeight'))
  p.screenshot(path=f'test-results/glass{w}.png')
  if w==1280:
   for i in range(4):
    p.click('.plate')
    p.wait_for_selector('dialog[open] img')
    p.keyboard.press('Escape')
    p.click('button[aria-label="Next project"]')
    p.wait_for_timeout(580)
    p.screenshot(path=f'test-results/card{i}.png')
  p.close()
 b.close()
