"""Local-only browser comparison. Run, then open each URL sequentially.

The fixture scrolls through the field and back for 22 seconds and reports rAF
intervals. It does not emulate physical trackpad input or measure GPU time.
"""
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse, parse_qs
import subprocess
import mimetypes
import sys

root = Path(__file__).resolve().parents[1]
revision = sys.argv[1] if len(sys.argv) > 1 else '074faef'
baseline = subprocess.check_output(['git', 'show', f'{revision}:site.js'], cwd=root)
fixture = r'''
<script>
document.fonts.ready.then(()=>setTimeout(()=>{
  const out=document.createElement('pre');out.id='benchmark-result';
  out.style.cssText='position:fixed;z-index:100;top:75px;right:15px;padding:12px;background:#000;color:#fff;font:12px monospace;pointer-events:none;max-width:600px';document.body.append(out);
  if(document.documentElement.classList.contains('nogl')){out.textContent='Renderer not ready; benchmark skipped.';return;}
  const start=document.querySelector('#top').offsetTop,end=document.querySelector('#arms').offsetTop+innerHeight*2,frames=[],long=[];
  const observer=new PerformanceObserver(list=>long.push(...list.getEntries().map(x=>x.duration)));observer.observe({type:'longtask',buffered:false});
  let began=0,last=0;const duration=22000;
  function tick(now){
    if(!began){began=last=now;}else frames.push(now-last);last=now;
    const t=Math.min(1,(now-began)/duration);
    scrollTo({top:start+(end-start)*(.5-.5*Math.cos(t*Math.PI*2)),behavior:'instant'});
    out.textContent='Scroll benchmark '+Math.round(t*100)+'%';
    if(t<1)requestAnimationFrame(tick);
    else{
      observer.disconnect();const s=[...frames].sort((a,b)=>a-b),q=p=>+s[Math.floor((s.length-1)*p)].toFixed(2);
      out.textContent=JSON.stringify({frames:frames.length,median:q(.5),p95:q(.95),p99:q(.99),over25:frames.filter(x=>x>25).length,over50:frames.filter(x=>x>50.5).length,longTasks:long.length,longestTask:Math.round(Math.max(0,...long)),viewport:[innerWidth,innerHeight],dpr:devicePixelRatio},null,2);out.dataset.done='true';
    }
  }
  requestAnimationFrame(tick);
},4000));
</script>
'''


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        url = urlparse(self.path)
        parts = url.path.strip('/').split('/')
        if parts[0] not in ('baseline', 'candidate'):
            self.send_error(404)
            return
        mode = parts[0]
        relative = '/'.join(parts[1:]) or 'index.html'
        file = (root / relative).resolve()
        if (not file.is_relative_to(root) or not file.is_file()
                or file.suffix not in ('.html', '.js', '.css', '.woff2', '.jpg', '.webp')):
            self.send_error(404)
            return
        data = baseline if mode == 'baseline' and relative == 'site.js' else file.read_bytes()
        if relative == 'index.html':
            check = parse_qs(url.query).get('check', [''])[0]
            if check == 'reduced':
                setup = "const nativeMedia=window.matchMedia.bind(window);window.matchMedia=q=>q==='(prefers-reduced-motion: reduce)'?{matches:true,media:q,addEventListener(){},removeEventListener(){}}:nativeMedia(q);"
            elif check == 'fallback':
                setup = "const nativeContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...args){return /webgl/i.test(kind)?null:nativeContext.call(this,kind,...args)};"
            else:
                setup = ''
                data = data.replace(b'</body>', fixture.encode() + b'</body>')
            if setup:
                data = data.replace(b'<script src="site.js">', ('<script>' + setup + '</script><script src="site.js">').encode())
        self.send_response(200)
        self.send_header('Content-Type', mimetypes.guess_type(file)[0] or 'application/octet-stream')
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(data)


print('Open http://127.0.0.1:4185/baseline/ then /candidate/', flush=True)
ThreadingHTTPServer(('127.0.0.1', 4185), Handler).serve_forever()
