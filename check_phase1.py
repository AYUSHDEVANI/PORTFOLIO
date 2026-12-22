from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 p=b.new_page()
 p.set_default_timeout(8000)
 errors=[]
 p.on("pageerror",lambda err:errors.append(str(err)))
 for w,h in [(1440,900),(390,844),(568,320),(820,1180)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.goto(sys.argv[1])
  p.wait_for_selector('canvas[data-frame="0"]')
  p.wait_for_timeout(1550)
  p.screenshot(path=f'test-results/phase1-{w}.png')
  if w<=800:
   p.click('#menu')
   p.keyboard.press('Escape')
   assert p.evaluate('document.activeElement.id')=='menu'
   p.click('#menu')
  p.click('nav a[href="#projects"]')
  p.wait_for_selector('canvas[data-frame="365"]')
  assert p.locator('nav a[aria-current]').get_attribute('href')=='#projects'
  p.click('.contact')
  p.wait_for_selector('canvas[data-frame="575"]')
  p.click('.logo')
  p.wait_for_selector('canvas[data-frame="0"]')
  print(w,'passed')
 assert not errors,errors
 b.close()
