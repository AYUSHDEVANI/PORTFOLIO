from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
Path("test-results").mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome")
 errors=[]
 for w,h in [(1440,900),(390,844),(320,568),(568,320),(768,1024),(667,375),(844,390),(820,650)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<1000,has_touch=w<1000,reduced_motion="no-preference" if w==1440 else "reduce")
  p.on("pageerror",lambda e:errors.append(str(e)))
  p.set_default_timeout(7000)
  p.goto(sys.argv[1]+"/#skills")
  def frame(n):p.wait_for_selector(f'canvas[data-frame="{n}"]')
  def fits(id,label):
   err=p.locator('#'+id+' .copy').evaluate("e=>[e.scrollHeight-e.clientHeight,e.scrollWidth-e.clientWidth]")
   if max(err)>2:errors.append((w,id,label,err))
  frame(278)
  p.evaluate("document.fonts.ready")
  p.wait_for_timeout(450)
  p.screenshot(path=f'test-results/skills-{w}.png')
  for category in p.locator('[aria-label="Skill categories"] button').all():
   category.click()
   for btn in p.locator('#skills [aria-controls="skill-example"]').all():
    btn.click()
    assert btn.get_attribute('aria-pressed')=='true'
    assert btn.inner_text() in p.locator('#skill-example').inner_text()
    fits('skills',btn.inner_text())
  p.locator('[aria-label="Skill categories"] button').first.click()
  p.locator('#skills [aria-controls="skill-example"]').nth(1).click()
  p.locator('#skill-example a').click()
  frame(365)
  assert 'PIKRS' in p.locator('.project-body[aria-hidden=false] h2').inner_text()
  p.evaluate("document.getElementById('experience').scrollIntoView({behavior:'instant'})")
  frame(398)
  p.wait_for_timeout(850 if w==1440 else 100)
  p.screenshot(path=f'test-results/roles-{w}.png')
  fits('experience','first')
  for summary in p.locator('summary').all()[1:]:
   summary.focus()
   p.keyboard.press("Enter")
   assert p.locator('details[open]').count()==1
   fits('experience',summary.inner_text().splitlines()[0])
  print(w,errors[-2:],flush=True)
  p.close()
 print(errors)
 b.close()
 assert not errors
