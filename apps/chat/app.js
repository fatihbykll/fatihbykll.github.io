const out=document.querySelector('pre');
(async()=>{
 const py=await loadPyodide({indexURL:new URL('../runtime/',location.href).href});
 py.runPython(await (await fetch('lesson.py')).text());
 const btn=document.querySelector('button');
 btn.disabled=false;
 btn.onclick=()=>{
  py.globals.set('message',document.querySelector('textarea').value);
  out.textContent=['Sezar · 3 adım',py.runPython('CaesarCipher.encrypt(message,3)'),'','Vigenère · DEMO',py.runPython('VigenereCipher.encrypt(message,"DEMO")'),'','MD5',py.runPython('MD5Hash.hash(message)')].join('\n');
 };
 btn.click();
})().catch(()=>out.textContent='Modüller yüklenemedi. Sayfayı yenileyin.');
