(() => {
  const id = 'G-Q6EEZKDW3T';
  if (!/^G-[A-Z0-9]+$/.test(id) || location.hostname !== 'fatihbykll.github.io') return;
  const tr = document.documentElement.lang === 'tr';
  const key = 'fatihOS.analytics.v1';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  let enabled = choice === 'yes';
  function tag(){window.dataLayer.push(arguments)}
  function start(){
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{page_location:location.origin+location.pathname,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none'});
    const script=document.createElement('script');
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
    document.addEventListener('click',e=>{
      const link=e.target.closest('a[href]');
      if(!link || !enabled) return;
      const url=new URL(link.href);
      if(url.hostname==='github.com' && /^\/fatihbykll\/[\w.-]+\/?$/.test(url.pathname))
        tag('event','project_click',{project_name:url.pathname.split('/')[2]});
    },true);
  }
  if(enabled) start();
  class AnalyticsChoice extends HTMLElement {
    connectedCallback(){
      const button=document.createElement('button');
      button.type='button';
      button.className='analytics-choice';
      button.textContent=tr?'Ziyaret istatistikleri':'Visitor analytics';
      button.onclick = showPrivacy;
      this.replaceChildren(button);
    }
  }
  let prompted = false;
  function showPrivacy(){
    if(document.querySelector('.analytics-dialog[open]')) return;
    prompted = true;
    const dialog=document.createElement('dialog');
    dialog.className='analytics-dialog';
    dialog.setAttribute('aria-labelledby','privacy-heading');
    dialog.setAttribute('aria-describedby','privacy-info');
    dialog.innerHTML=`
      <header><span>fatih<b>OS</b> / ${tr?'Gizlilik':'Privacy'}</span>
      <button aria-label="${tr?'Kapat':'Close'}">×</button></header>
      <section>
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3 6v6q1 6 9 10 8-4 9-10V6Z"/><path d="M9 14v-3m3 3V7m3 7V9"/></svg>
      <h2 id="privacy-heading">${enabled?(tr?'Analiz çerezleri açık':'Analytics cookies are on'):(tr?'Analiz çerezlerine izin verir misin?':'Allow analytics cookies?')}</h2>
      <p id="privacy-info">${tr?'Google Analytics ile sayfa ziyaretlerini, yaklaşık konumu ve proje bağlantılarına tıklamaları ölçüyorum. İzin vermeden de tüm uygulamaları kullanabilirsin. Tercihini Ayarlar’dan değiştirebilirsin.':'I use Google Analytics to measure visits, approximate location and project clicks. All apps work without cookies. You can change your choice in Settings.'}</p>
      <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">${tr?'Google Gizlilik Politikası':'Google Privacy Policy'} ↗</a>
      <footer><button>${enabled?(tr?'Kapat':'Close'):(tr?'Reddet':'Decline')}</button><button>${enabled?(tr?'İzni kaldır':'Withdraw consent'):(tr?'İzin ver':'Allow')}</button></footer>
      </section>`;
    const [close,decline,toggle]=dialog.querySelectorAll('button');
    close.onclick=()=>dialog.close();
    decline.onclick=()=>{
      if(!enabled) {
        try {localStorage.setItem(key,'no')} catch {}
      }
      dialog.close();
    };
    toggle.onclick=()=>{
      enabled=!enabled;
      try{localStorage.setItem(key,enabled?'yes':'no')}catch{}
      dialog.close();
      if(enabled) start();
      else {
        window['ga-disable-'+id]=true;
        for(const cookie of document.cookie.split(';')){
          const name=cookie.split('=')[0].trim();
          if(name==='_ga'||name==='_ga_'+id.slice(2)){
            for(const scope of ['', '; Domain='+location.hostname])
              document.cookie=name+'=; Max-Age=0; Path=/'+scope;
          }
        }
        location.reload();
      }
    };
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.showModal();
  }
  const desktop=document.getElementById('os');
  if(desktop && !choice){
    const check=()=>{
      if(!desktop.classList.contains('live')) return;
      observer.disconnect();
      if(!prompted) showPrivacy();
    };
    const observer=new MutationObserver(check);
    observer.observe(desktop,{attributes:true,attributeFilter:['class']});
    check();
  }
  customElements.define('analytics-choice',AnalyticsChoice);
  addEventListener('storage',e=>{if(e.key===key||e.key===null)location.reload()});
})();
