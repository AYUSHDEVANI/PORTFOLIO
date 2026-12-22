from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 p=b.new_page(is_mobile=True,has_touch=True,viewport={'width':390,'height':844},device_scale_factor=2)
 p.goto(sys.argv[1])
 p.wait_for_selector('canvas[data-frame="0"]')
 c=p.context.new_cdp_session(p)
 c.send("Network.enable")
 c.send("Network.emulateNetworkConditions",dict(offline=False,latency=120,downloadThroughput=1000000,uploadThroughput=500000))
 p.wait_for_timeout(1500)
 metrics=p.evaluate("""async()=>{
 const el=document.querySelector('canvas'),root=document.querySelector('.portfolio');
 let start=performance.now(),last=start,changes=0,maxGap=0,prev=0,scenes=[],dt=0;
 while(dt<6400){
  scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*dt/6400,behavior:'instant'});
  await new Promise(requestAnimationFrame);
  const n=+el.dataset.frame;
  if(n!==prev){let now=performance.now();maxGap=Math.max(maxGap,now-last);changes++;prev=n;last=now;
  if(scenes.at(-1)!==root.dataset.scene)scenes.push(root.dataset.scene)}
  dt=performance.now()-start
 }
 return {changes,maxGap:Math.round(Math.max(maxGap,performance.now()-last)),prev,scenes,width:el.width}
}""")
 print(metrics,flush=True)
 assert metrics["changes"]>40 and metrics["maxGap"]<1250 and metrics["prev"]>490
 for name,n in [('contact',575),('skills',278),('projects',365),('home',0)]:
  p.evaluate("id=>document.getElementById(id).scrollIntoView({behavior:'instant'})",name)
  p.wait_for_selector(f'canvas[data-frame="{n}"][data-quality="full"]',timeout=20000)
  assert p.locator('.portfolio').get_attribute('data-scene')==name
  print(name,n,"settled",flush=True)
 b.close()
