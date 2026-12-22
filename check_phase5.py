from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1].rstrip('/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    p=browser.new_page(java_script_enabled=False)
    p.goto(url)
    assert p.locator('h1').is_visible()
    p.close()
    for mode in ['no-preference','reduce']:
        p=browser.new_page(reduced_motion=mode)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(8000)
        response=p.goto(url)
        assert response.headers['x-content-type-options']=='nosniff'
        assert 'x-powered-by' not in response.headers
        def frame(n):p.wait_for_selector(f'canvas[data-frame="{n}"]')
        frame(0)
        p.wait_for_timeout(1800)
        resources=p.evaluate("""()=>{let rows={}; for(let e of performance.getEntriesByType('resource')){let k=new URL(e.name).pathname.split('/')[1];rows[k]=(rows[k]||0)+e.encodedBodySize}return rows}""")
        print(mode,resources,flush=True)
        assert 'projects' not in resources and 'film' not in resources
        assert resources.get('sequence',0) <= (0 if mode=='reduce' else 510000)
        assert resources.get('hd',0) <= (160000 if mode=='reduce' else 990000)
        assert 'max-age=3600' in p.request.get(url+'/sequence/0.bin').headers['cache-control']
        for section,n in [('about',79),('skills',278),('projects',365),('experience',398),('contact',575),('home',0)]:
            p.evaluate('id=>document.getElementById(id).scrollIntoView({behavior:"instant"})',section)
            frame(n)
            if section=='projects':
                p.wait_for_function("()=>document.querySelectorAll('.plate img').length===5 && [...document.querySelectorAll('.plate img')].every(i=>i.naturalWidth>0)")
        assert not p.locator('a[href="/film"]').count()
        redirect=p.request.get(url+'/film',max_redirects=0)
        assert redirect.status==308 and redirect.headers['location']=='/'
        p.goto(url+'/film')
        frame(0)
        assert p.url==url+'/'
        assert not errors,errors
        p.close()
    browser.close()
