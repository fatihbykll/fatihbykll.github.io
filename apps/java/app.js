const [keyField,valueField]=document.querySelectorAll('input');
const keys=new Set();
function add(k,v){store(k,v);keys.add(k);display(k)}
function display(k){
 const result=lookup(k);
 document.querySelector('output').textContent=result===null?'Kayıt bulunamadı':k+' → '+result+' · Bölme '+bucket(k);
 const container=document.querySelector('div');container.replaceChildren();
 for(let i=0;i<15;i++){
  const row=[...keys].filter(n=>bucket(n)===i);
  if(!row.length)continue;
  const card=document.createElement('article');
  card.textContent='Bölme '+i+'   |   '+row.map(n=>n+' : '+lookup(n)).join('   →   ');
  container.append(card);
 }
}
add(1,'Linux');add(16,'Windows');
document.querySelector('form').onsubmit=e=>{e.preventDefault();add(keyField.valueAsNumber,valueField.value)};
document.querySelector('button[type=button]').onclick=()=>{if(keyField.reportValidity())display(keyField.valueAsNumber)};
