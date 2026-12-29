(() => {
  const id = 'G-Q6EEZKDW3T';
  if (!/^G-[A-Z0-9]+$/.test(id) || location.hostname !== 'fatihbykll.github.io') return;
  const tr = document.documentElement.lang === 'tr';
  const key = 'fatihOS.analytics.v1';
  let enabled = false;
  try { enabled = localStorage.getItem(key) === 'yes'; } catch {}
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
      button.onclick=()=>{
        const dialog=document.createElement('dialog');
        dialog.className='analytics-dialog';
        const title=tr?'Ziyaret istatistikleri':'Visitor analytics';
        dialog.setAttribute('aria-label',title);
        dialog.innerHTML='<h2>'+title+'</h2><p>'+(tr?'İzin verirsen Google Analytics çerezlerle sayfa ziyaretlerini, yaklaşık konumu ve proje bağlantılarına tıklamaları ölçer. Tercihini buradan veya Ayarlar’dan değiştirebilirsin.':'With your permission Google Analytics uses cookies to measure visits, approximate location and project clicks. Change your choice here or in Settings.')+'</p><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google ↗</a><p>'+(enabled?(tr?'Açık':'On'):(tr?'Kapalı':'Off'))+'</p><form method="dialog"><button type="button">'+(tr?'Kapat':'Close')+'</button><button type="button">'+(enabled?(tr?'İzni kaldır':'Withdraw consent'):(tr?'İzin ver':'Allow'))+'</button></form>';
        const [close,toggle]=dialog.querySelectorAll('button');
        close.onclick=()=>dialog.close();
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
      };
      this.replaceChildren(button);
    }
  }
  customElements.define('analytics-choice',AnalyticsChoice);
  addEventListener('storage',e=>{if(e.key===key||e.key===null)location.reload()});
})();
