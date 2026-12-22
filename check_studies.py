from playwright.sync_api import sync_playwright
import sys
from pathlib import Path
Path('test-results').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 errors=[]
 for w,h in [(1440,900),(390,844),(320,568),(820,1180),(568,320)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<1000,has_touch=w<1000,reduced_motion='no-preference' if w>=1000 else 'reduce')
  p.set_default_timeout(6500)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(sys.argv[1]+'/#projects')
  p.wait_for_selector('canvas[data-frame="365"]')
  p.wait_for_timeout(400)
  before=p.evaluate('scrollY')
  if w==390:p.screenshot(path='test-results/gallery-phase2.png')
  for i in range(4):
   launch=p.locator('#projects button.cta')
   title=p.locator('.project-body[aria-hidden=false] h2').inner_text()
   launch.click()
   d=p.locator('dialog[open]')
   d.locator('article').wait_for()
   assert d.locator('h2').inner_text()==title
   assert d.evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(w,title)
   flow=d.locator('[aria-label="Architecture steps"] button')
   assert flow.count()==5
   flow.nth(2).click()
   assert flow.nth(2).get_attribute('aria-pressed')=='true'
   if i==0 and w in [390,1440]:
    d.evaluate("d=>d.scrollTop=d.querySelector('article h3:nth-of-type(1)').parentElement.querySelector('[aria-label=Scenario]').parentElement.offsetTop-82")
    p.wait_for_timeout(400)
    p.screenshot(path=f'test-results/study-{w}.png')
   d.locator('[aria-label="Scenario"] button').last.click()
   assert flow.last.get_attribute('aria-pressed')=='true' or i==3
   flow.last.click()
   d.locator('[aria-label="Restart walkthrough"]').click()
   assert flow.first.get_attribute('aria-pressed')=='true'
   d.locator('[aria-label="Next step"]').click()
   p.keyboard.press('ArrowRight')
   assert d.locator('h2').inner_text()==title
   if i%2:p.keyboard.press('Escape')
   else:d.locator('[aria-label="Close case study"]').click()
   assert abs(p.evaluate('scrollY')-before)<2
   assert p.locator('canvas[data-frame]').get_attribute('data-frame')=='365'
   p.click('[aria-label="Next project"]')
  print(w,'passed')
  p.close()
 assert not errors,errors
 b.close()
