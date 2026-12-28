const out=document.querySelector('pre');
(async()=>{
 const py=await loadPyodide({indexURL:new URL('../runtime/',location.href).href});
 py.runPython(await (await fetch('report.py')).text());
 py.runPython('import csv, io');
 const btn=document.querySelector('button');
 btn.disabled=false;
 btn.onclick=()=>{
  py.globals.set('content',document.querySelector('textarea').value);
  try{out.textContent=py.runPython('build_report(stats(clean(csv.DictReader(io.StringIO(content)))))')}
  catch{out.textContent='name,age,city başlıklarını ve satırları kontrol edin.'}
 };
 btn.click();
})().catch(()=>out.textContent='Python yüklenemedi. Sayfayı yenileyin.');
