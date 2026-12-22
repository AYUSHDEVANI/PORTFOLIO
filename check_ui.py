from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
from io import BytesIO
import sys
Path('test-results').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for w,h in [(1440,900),(390,844),(320,620),(844,390)]:
  p=b.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce')
  p.on('pageerror',lambda e:print(e))
  p.goto(sys.argv[1])
  p.wait_for_selector('canvas[data-frame="0"]',timeout=5000)
  p.evaluate('document.fonts.ready')
  thumbs=[]
  for id,n in zip(['home','about','skills','projects','experience','contact'],[0,79,278,365,398,575]):
   p.evaluate("id=>document.getElementById(id).scrollIntoView({behavior:'instant'})",id)
   p.wait_for_selector(f'canvas[data-frame="{n}"]',timeout=4000)
   val=p.evaluate("""id=>{const copy=document.getElementById(id).firstElementChild;
   const top=copy.firstElementChild.getBoundingClientRect().top-document.querySelector('header').getBoundingClientRect().bottom;
   const bottom=document.querySelector('footer').getBoundingClientRect().top-copy.lastElementChild.getBoundingClientRect().bottom;
   return [top,bottom,document.documentElement.scrollWidth-innerWidth]}""",id)
   if min(val[:2])<0 or val[2]>0:print(w,id,val)
   im=Image.open(BytesIO(p.screenshot()))
   im.thumbnail((460 if w>800 else 194,430));thumbs.append(im)
  x,y=thumbs[0].size
  m=Image.new('RGB',(3*x,2*y))
  for i,im in enumerate(thumbs):m.paste(im,(x*(i%3),y*(i//3)))
  m.save(f'test-results/preview{w}.png')
  p.close()
 b.close()
