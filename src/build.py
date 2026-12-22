#!/usr/bin/env python3
"""Builds the public Bookbox into the repo root:  python3 src/build.py   (needs node; esbuild via npx)"""
import hashlib,json,pathlib,re,subprocess
S=pathlib.Path(__file__).resolve().parent; R=S.parent
rd=lambda n:(S/n).read_text()
full=subprocess.run(['node',str(S/'compile.mjs'),str(S/'box.dc.html'),str(S/'runtime.js')],capture_output=True,text=True,check=True).stdout
(R/'app.full.js').write_text(full)
subprocess.run(['npx','--yes','esbuild',str(R/'app.full.js'),'--minify','--charset=utf8','--outfile='+str(R/'app.js'),'--log-level=warning','--allow-overwrite'],check=True)
(R/'app.full.js').unlink()
(R/'data.js').write_text('window.__RP='+json.dumps(json.loads(rd('data.json')),ensure_ascii=False,separators=(',',':'))+';\n')
(R/'bookbox.js').write_text(rd('bookbox.js'))
V=hashlib.sha1(b''.join((R/f).read_bytes() for f in ('app.js','data.js','bookbox.js'))+rd('embed.js').encode()+rd('embed.css').encode()).hexdigest()[:8]
helmet=rd('box.dc.html').split('<helmet>')[1].split('</helmet>')[0].strip()
box=rd('shell.html').replace('{{HELMET}}',helmet)
box=re.sub(r'<script>\(function\(\)\{var V="\{\{V\}\}".*?</script>\n?','',box,count=1,flags=re.S)
box=box.replace('</head>','<style>\n'+rd('embed.css')+'</style>\n</head>',1).replace('<script src="app.js','<script src="bookbox.js?v={{V}}"></script>\n<script src="app.js',1)
box=box.replace('</body>','<script>\n'+rd('embed.js')+'</script>\n</body>',1)
(R/'box.html').write_text(box.replace('{{V}}',V)); (R/'index.html').write_text(rd('index.src.html').replace('{{V}}',V)); (R/'.nojekyll').write_text('')
fonts=re.findall(r'https://fonts\.googleapis\.com/css2[^"]*',box)[0]
(R/'preload.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Loading the Bookbox early</title><meta name="robots" content="noindex"></head><body><script>
// Opened invisibly by the portfolio when the Bookbox card opens. It only downloads the box's files, so the box opens sooner.
Promise.all(%s.map(function(f){return fetch(f,{priority:'low'}).then(function(r){return r.arrayBuffer()}).catch(function(){})})).then(function(){window.done=true});
var l=document.createElement('link');l.rel='stylesheet';l.href='%s';document.head.append(l);
</script></body></html>
''' % (json.dumps([f+'?v='+V for f in ('app.js','data.js','bookbox.js')]),fonts.replace('&amp;','&')))
print('built',V)
