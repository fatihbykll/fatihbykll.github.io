(async()=>{
 const py=await loadPyodide({indexURL:new URL('../runtime/',location.href).href});
 await py.loadPackage('sqlite3');
 py.unpackArchive(await (await fetch('shop.zip')).arrayBuffer(),'zip');
 py.runPython(await (await fetch('shop.py')).text());
 const render=py.globals.get('render');
 function draw(path='',token=''){
  const doc=new DOMParser().parseFromString(render(path,token),'text/html');
  if(!document.querySelector('style'))document.head.append(doc.querySelector('style'));
  document.body.removeAttribute('style');
  document.body.replaceChildren(doc.querySelector('main'));
 }
 draw();
 document.addEventListener('submit',e=>{
  e.preventDefault();
  draw(e.submitter.getAttribute('formaction'),e.target.elements.csrfmiddlewaretoken.value);
 });
})().catch(e=>{console.error(e.message.slice(-230));document.querySelector('#status').textContent='Başlatılamadı. Sayfayı yenileyin.'});
