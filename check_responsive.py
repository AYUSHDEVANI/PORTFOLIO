from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
Path('test-results').mkdir(exist_ok=True)
sizes=[(320,568),(360,640),(375,667),(390,844),(430,932),(540,720),(768,1024),(820,1180),(1024,1366),(1024,768),(1180,820),(568,320),(667,375),(740,360),(844,390),(915,412),(1366,768),(1920,1080),(800,800),(900,700),(640,480),(1280,600),(344,882)]
with sync_playwright() as pw:
 b=pw.chromium.launch()
 p=b.new_page(is_mobile=True,has_touch=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(sys.argv[1])
 p.wait_for_selector('canvas[data-frame="0"]')
 p.evaluate('document.fonts.ready')
 for w,h in sizes:
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_timeout(85)
  for scene,n in zip(['home','about','skills','projects','experience','contact'],[0,79,278,365,398,575]):
   p.evaluate("id=>document.getElementById(id).scrollIntoView({behavior:'instant'})",scene)
   p.wait_for_selector(f'canvas[data-frame="{n}"]',timeout=4000)
   val=p.evaluate("""id=>{
   const el=s=>document.querySelector(s), box=s=>el(s).getBoundingClientRect(),copy=el('#'+id+' .copy');
   const issues=[copy.scrollHeight-copy.clientHeight,copy.scrollWidth-copy.clientWidth,document.documentElement.scrollWidth-innerWidth];
   if(id==='projects'){
    const a=box('.plate'), t=copy.getBoundingClientRect()
    issues.push(box('header').bottom-a.top,a.bottom-box('footer').top,a.right-innerWidth,Math.min(a.bottom-t.top,t.right-a.left))
   }
   return issues.map(Math.round)
   }""",scene)
   if max(val)>1:errors.append((w,h,scene,val))
   if scene=='projects' and w in [320,768,844,1024,390,568]:p.screenshot(path=f'test-results/projects-{w}-{h}.png')
 print(errors)
 b.close()
 assert not errors
