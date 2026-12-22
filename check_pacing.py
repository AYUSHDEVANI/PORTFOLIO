from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for w,h in [(1440,800),(390,844),(768,1024)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<1000,has_touch=w<1000)
  p.set_default_timeout(5500)
  p.goto(sys.argv[1])
  def check(n):p.wait_for_selector(f'canvas[data-frame="{n}"]')
  check(0)
  distance=p.evaluate('(document.documentElement.scrollHeight-innerHeight)/innerHeight')
  print(w, distance)
  assert abs(distance-13.71)<.02
  p.evaluate("scrollTo({top:innerHeight*.435,behavior:'instant'})")
  p.wait_for_function('Math.abs(Number(document.querySelector("canvas").dataset.frame)-12.5)<1')
  for scene,n in [('about',79),('skills',278),('projects',365),('experience',398),('contact',575)]:
   p.evaluate("id=>document.getElementById(id).scrollIntoView({behavior:'instant'})",scene)
   check(n)
   if scene=='projects':p.wait_for_selector('.plate:visible')
  p.goto(sys.argv[1]+'/film')
  check(0)
  p.evaluate("scrollTo(0,document.documentElement.scrollHeight)")
  check(575)
  p.close()
 b.close()
