from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch()
 p=b.new_page(viewport={'width':1280,'height':720})
 p.goto(sys.argv[1])
 p.wait_for_selector('canvas[data-frame="0"]',timeout=4000)
 p.wait_for_timeout(1200)
 p.screenshot(path='test-results/hero.png')
 result=p.evaluate("""async()=>{
 let log=[],el=document.querySelector('canvas'),start=performance.now(),duration=5800
 let sections=[...document.querySelectorAll('section')]
 let last=0
 while(performance.now()-start<duration){
   const ratio=(performance.now()-start)/duration
   window.scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*ratio,behavior:'instant'})
   await new Promise(requestAnimationFrame)
   const n=Number(el.dataset.frame)
   if(n!==last){
    log.push([Math.round(performance.now()-start),n,document.querySelector('.portfolio').dataset.scene])
    last=n
   }
 }
 return log
}""")
 print('updates',len(result),'max time between updates',max([b[0]-a[0] for a,b in zip(result,result[1:])]),'max jump',max([b[1]-a[1] for a,b in zip(result,result[1:])]))
 print([j for i,j in enumerate(result) if i==0 or result[i-1][2]!=j[2]])
 b.close()
