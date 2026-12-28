const $=s=>document.querySelector(s);
const q=new URLSearchParams(location.search), en=q.get('lang')==='en', t=(a,b)=>en?b:a;
const pages=[
 ['tasks','TaskManagementSystem','Görev panosu','Task board','Bir görevi sonraki aşamaya taşı.','Move a task to its next stage.','#92c6ff','#234378'],
 ['library','mobilprogramlama_proje','Kütüphane · Kat 1','Library · Floor 1','Boş bir masa seç. Gri masalar dolu.','Choose a desk. Grey desks are occupied.','#77ebcd','#135450'],
 ['cart','e-eczane-demo','E-Eczane · Sepet','E-Eczane · Cart','Stok sınırını ve sepet toplamını dene. Ödeme alınmaz.','Try the stock limits and cart total. No payments.','#a4f1c4','#18523f'],
 ['java','veriyapilari-java','Java · HashMap','Java · HashMap','15 bölmeli bir tabloda aynı bölmeye düşen anahtarları bul.','Explore collisions in a table with 15 buckets.','#ffd08a','#634120'],
 ['csv','betik_diller','CSV · Veri temizleme','CSV · Data cleaning','Örnek satırlardaki boşlukları ve tekrarları temizle.','Trim spaces and remove duplicate sample rows.','#d2afff','#4c2978'],
 ['chat','kriptoloji','Mesaj akışı','Message flow','Temsili akış. Ağ bağlantısı kurmaz ve şifreleme yapmaz.','Illustration only. No network traffic or encryption.','#91eaff','#145368']
];
const [id,repo,tr,eng,hint,help,ink,glow]=pages.find(x=>x[0]===q.get('id'))||pages[0];
document.documentElement.lang=en?'en':'tr';
document.body.style.setProperty('--ink',ink);
document.body.style.setProperty('--glow',glow);
document.title=$('h1').textContent=t(tr,eng);
$('p').textContent=t(hint,help);
$('#source').href='https://github.com/fatihbykll/'+repo;
$('#lang').textContent=t('English','Türkçe');
$('#lang').href='?id='+id+'&lang='+t('en','tr');
$('small').textContent=t('Tarayıcı önizlemesi · Örnek veriler sayfa yenilenince sıfırlanır.','Browser preview · Sample data resets on reload.');
const section=$('section');
function node(tag,parent,text){
 const n=document.createElement(tag);parent.append(n);n.textContent=text;return n;
}
function button(parent,label,fn,disabled=false){
 const b=node('button',parent,label);b.onclick=fn;b.disabled=disabled;return b;
}
const row=text=>node('article',section,text);
const result=()=>node('output',section,'');
if(id==='cart'){
 const counts=[0,0,0];
 const total=result();
 [t('El kremi','Hand cream'),t('Pamuk','Cotton'),t('Sıvı sabun','Liquid soap')].forEach((name,i)=>{
  const r=row(name+' · '+(i+1)*30+' ₺'),d=node('div',r,'');
  const minus=button(d,'−',()=>change(-1),true),qty=node('strong',d,0),plus=button(d,'+',()=>change(1));
  for(const b of [minus,plus]) b.setAttribute('aria-label',name+' '+b.textContent);
  function change(step){
   counts[i]+=step;qty.textContent=counts[i];minus.disabled=!counts[i];plus.disabled=counts[i]===i+1;
   total.textContent=t('Toplam','Total')+' · '+counts.reduce((sum,n,j)=>sum+n*(j+1)*30,0)+' ₺';
  }
  change(0);
 });
}else if(id==='library'){
 const o=result(),grid=node('div',section,'');grid.className='seats';
 for(let i=1;i<=24;i++){
  const b=button(grid,'A'+i,()=>{
   for(const seat of grid.children)seat.setAttribute('aria-pressed',seat===b);
   o.textContent=t('Seçilen masa','Selected desk')+' · A'+i;
  },[2,5,8,11,13,16,20,24].includes(i));
  b.setAttribute('aria-pressed','false');
 }
 grid.firstChild.click();
}else if(id==='tasks'){
 const steps=t(['Planlandı','Devam ediyor','Tamamlandı'],['Planned','In progress','Done']);
 t(['Arama filtresi','Mobil tasarım','API testleri'],['Search filter','Mobile layout','API tests']).forEach((task,i)=>{
  const r=row(task),s=node('b',r,steps[i]);
  button(r,t('İlerlet','Advance'),e=>{i=(i+1)%3;s.textContent=steps[i];e.target.textContent=i===2?t('Yeniden aç','Reopen'):t('İlerlet','Advance')}).textContent=i===2?t('Yeniden aç','Reopen'):t('İlerlet','Advance');
 });
}else if(id==='java'){
 const o=result(), buckets=new Map();
 for(const key of [1,16,31,-1,14]){
  const index=((key%15)+15)%15;
  const b=button(section,'+ '+key,()=>{
   b.disabled=true;
   if(!buckets.has(index))buckets.set(index,node('b',row(t('Bölme ','Bucket ')+index),''));
   const line=buckets.get(index);line.textContent+=(line.textContent?' → ':'')+key;
   o.textContent=key+' mod 15 = '+index;
  });
  if(key===1||key===16)b.click();
 }
}else if(id==='csv'){
 const raw=['  Ada,24','Ece,22','Ada,24',' Deniz,23 '];
 const o=result(),b=button(section,'',()=>show(!clean));
 let clean=false;
 function show(state){
  clean=state;section.querySelectorAll('article').forEach(r=>r.remove());
  const lines=clean?[...new Set(raw.map(x=>x.trim()))]:raw;
  lines.forEach((x,i)=>node('b',row('0'+(i+1)),x.replaceAll(' ','·')));
  o.textContent=lines.length+t(' satır',' rows');b.textContent=clean?t('Sıfırla','Reset'):t('Temizle','Clean');
 }
 show(false);
}else{
 const steps=t(['İstemci · Mesaj hazır','Sunucu · Mesaj alındı','İstemci · Yanıt alındı'],['Client · Message ready','Server · Message received','Client · Reply received']);
 let i=0;const o=result();
 steps.forEach((s,j)=>node('b',row(s),'0'+(j+1)));
 const b=button(section,t('Sonraki adım','Next step'),()=>{i=(i+1)%3;show()});
 function show(){o.textContent=steps[i];section.querySelectorAll('article').forEach((r,j)=>r.style.opacity=i===j?1:.58)}
 show();
}
