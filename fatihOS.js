const fontStyle = document.getElementById('fontStyle');
if (fontStyle.sheet) fontStyle.media='all';
else fontStyle.addEventListener('load', () => { fontStyle.media='all'; }, {once:true});

{
  /* ================= İÇERİK ================= */
  const I = {
    user:'<circle cx="12" cy="7.5" r="4.6" class="solid"/><path d="M3 21c0-9 18-9 18 0Z" class="solid"/><path d="M9 15l3 3 3-3" class="ink"/>',
    projects:'<path d="M12 2 22 7 12 12 2 7Z" class="solid"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/>',
    experience:'<path d="M8 7V4h8v3"/><rect x="2" y="7" width="20" height="14" rx="3" class="solid"/><path class="ink" d="M2 12q10 4 20 0M12 12v4"/>',
    award:'<path d="M7 14 5 22l7-3 7 3-2-8"/><circle cx="12" cy="9" r="7.5" class="solid"/><path d="m9 9 2 2 4-4" class="ink"/>',
    mail:'<rect x="1" y="4" width="22" height="16" rx="4" class="solid"/><path class="ink" d="m2 6 10 8L22 6M2 19l6-7m8 0 6 7"/>',
    folder:'<path d="M2 18V4h7l3 3h9v3"/><path d="M1 10h22l-2 10H3Z" class="solid"/><path class="ink" d="M6 14h6"/>',
    chip:'<path d="M9 2v20M15 2v20M2 9h20M2 15h20"/><rect x="5" y="5" width="14" height="14" rx="3" class="solid"/><rect x="9" y="9" width="6" height="6" rx="1" class="ink"/>',
    term:'<path d="M4 5l7 7-7 7m9-1h8" stroke-width="3"/>',
    cv:'<path class="solid" d="M4 1h11l5 5v17H4Z"/><path class="ink" d="M14 2v5h5M8 11h8m-8 4h8m-8 4h4"/>',
    settings:'<path class="solid" d="M10 1h4l1 3 2 1 3-1 2 4-2 2v4l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-4L2 8l2-4 3 1 2-1Z"/><circle class="ink" cx="12" cy="12" r="4"/>',
    max:'<rect x="5" y="5" width="14" height="14" rx="2"/>',
    min:'<path d="M5 12h14"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>'
  };
  const svg = (k, s) => `<svg viewBox="0 0 24 24" aria-hidden="true"${s ? ` style="${s}"` : ''}>${I[k]}</svg>`;
  const posts = [
    { f:'pastezone_ssti_rce.md', cat:'Web', title:'PasteZone', desc:'Twig SSTI ile uzaktan kod çalıştırma, ardından PHP binary üzerindeki cap_setuid ile root.', tags:'ssti · twig · capabilities' },
    { f:'lorecoffee_jwt_none.md', cat:'Web', title:'LoreCoffee', desc:'JWT alg:none algoritma karışıklığı ile normal kullanıcıdan admin hesabına geçiş.', tags:'jwt · burp suite' },
    { f:'backupme_cve-2023-5360.md', cat:'Web', title:'Backup Me', desc:'Duplicator eklentisindeki path traversal (CVE-2023-5360) ile wp-config.php sızdırma.', tags:'wordpress · cve-2023-5360' },
    { f:'beacon_privesc_below.md', cat:'PrivEsc', title:'beacon', desc:'sudo NOPASSWD ile izin verilen below binary üzerinden zabbix kullanıcısından root’a.', tags:'sudo · linux' },
    { f:'void_forensics.md', cat:'Forensics', title:'Void', desc:'Ele geçirilmiş bir Debian sistemde kimlik bilgisi ve zararlı yazılım izlerinin peşinde.', tags:'dfir · debian' },
    { f:'phantomtechmarket_joomla.md', cat:'Web', title:'phantomtechmarket', desc:'Joomla 4.2.7 tema dosyası üzerinden webshell ve reverse shell.', tags:'joomla · rce' }
  ];
  const github = 'https://github.com/fatihbykll';
  const projects = [
    {
      id:'tasks',
      group:'Web', mark:'board', repo: 'TaskManagementSystem',
      title: 'Görev Yönetim Sistemi',
      description: 'MilSOFT yaz stajımda geliştirdiğim uygulamada görevleri Kanban panosunda sürükleyerek düzenleyebilir, görevlere yorum ve dosya ekleyebilirsin. SignalR bildirimleri anlık iletir.',
      tags: ['C#', '.NET Web API', 'PostgreSQL', 'SignalR']
    },
    {"id": "netwatch", "repo": "netwatch-demo", "mark": "wave", "title": "NetWatch", "description": "Altı kurgusal sistem olayını önceliğe göre filtrele. Panel çevrimdışı çalışır ve gerçek ağ verisi toplamaz.", "tags": ["JavaScript", "CSS", "HTML"], "group": "Web"},
    {"id": "cart", "repo": "e-eczane-demo", "mark": "screen", "title": "E-Eczane", "description": "Django kataloğunda sepet oturuma özel tutulur. Önizlemede örnek ürünlerle stok sınırını ve toplam tutarı deneyebilirsin.", "tags": ["Django", "SQLite", "Python"], "group": "Web"},
    {
      id:'library',
      group:'Mobil', mark:'books', repo: 'mobilprogramlama_proje',
      title: 'Kütüphane Rezervasyonu ve Kitap Takibi',
      description: 'Öğrenciler kat planında boş masaları canlı olarak görebilir, giriş koduyla masa ayırtabilir ve katalogdan kitap ödünç alabilir. Uygulama verileri önce cihazda saklar.',
      tags: ['Flutter', 'Dart', 'MVVM']
    },
    {"id": "java", "repo": "veriyapilari-java", "mark": "code", "title": "Java ile sözlük yapısı", "description": "1 ve 16 aynı bölmeye düştüğünde iki değer nasıl korunur? Anahtar ekleyerek çakışmaların nasıl çözüldüğünü gör.", "tags": ["Java", "HashMap"], "group": "Ders"},
    {
      id:'chat',
      group:'Ders', mark:'network', repo: 'kriptoloji',
      title: 'Kriptoloji ve Ağ Güvenliği',
      description: 'KTÜ Kriptoloji dersi için hazırlanan web uygulaması, istemci ve sunucu arasındaki mesajlaşmayı simüle ediyor. Şifreli trafiği Wireshark üzerinden incelemek mümkün.',
      tags: ['Python', 'Wireshark', 'İstemci–sunucu']
    },
    {"id": "csv", "repo": "betik_diller", "mark": "code", "title": "Betik Diller", "description": "Elif Can Bakkalaras’ın ders deposundan çatalladığım Python alıştırmaları. Önizlemede örnek CSV satırlarını temizle.", "tags": ["Python", "CSV"], "group": "Ders"},
    {"id": "os", "repo": "fatihbykll.github.io", "mark": "screen", "title": "fatihOS", "description": "İki video klibini kaydırmayla eşleştirdim. Laptop ekranına yaklaştığında bu etkileşimli masaüstü açılır.", "tags": ["JavaScript", "CSS", "HTML"], "group": "Web"}
  ];
  const academy = 'Cisco Networking Academy';
  const credentials = [
    ['Türkiye Siber Vatan Programı 2026 Dönemi', 'Haziran 2026', 'T.C. Batı Karadeniz Kalkınma Ajansı',
      'Belgeyi doğrula', 'https://drdogrulama.sanayi.gov.tr/tr/verify/34851956806962/'],
    ['CyberOps Associate', 'Mayıs 2025', academy,
      'Credly’de görüntüle', 'https://www.credly.com/badges/2b55dc99-7e75-43d1-b744-9a6fab026607'],
    ['CCNA: Introduction to Networks', 'Mart 2025', academy,
      'Credly’de görüntüle', 'https://www.credly.com/badges/3f375930-5277-455d-8049-97304c6acf4c'],
    ['NDG Linux Unhatched', 'Şubat 2025', academy,
      'LinkedIn’de görüntüle', 'https://www.linkedin.com/in/fatihbykl/overlay/Certifications/595553555/treasury/?profileId=ACoAAFTeB8cBm1o7OX5ek5rGlFmcD_mi0m_0cMc'],
    ['Introduction to Cybersecurity', 'Şubat 2025', academy,
      'Credly’de görüntüle', 'https://www.credly.com/badges/0b8a025f-3b88-439c-aa2b-412ef18030eb/linked_in_profile']
  ];
  const profile = {
    name: 'Fatih Bıyıklı',
    email: 'fatihhbykl@gmail.com',
    field: 'Yazılım Mühendisliği',
    university: 'Karadeniz Teknik Üniversitesi',
    internship: 'Temmuz – Ağustos 2026',
    competition: 'Siber Vatan 2026 CTF yarı finalinde DOKA sıralamasında ikinci oldum ve Türkiye finalinde takımımla yarıştım.'
  };
  const identity = `${profile.university} · ${profile.field} · Lisans`;
  const projectMarks = {
    board:'<rect x="3" y="4" width="5" height="15" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="6" rx="1"/>',
    books:'<path d="M4 4h4v16H4zM11 4v16m3-15 4-1 3 15-4 1zM4 8h4"/>',
    network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M10 8 6 15M14 8l4 7M8 18h8"/>',
    screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M7 9l3 2-3 2m6 0h4"/>',
    wave:'<path d="M2 12h4l3-8 5 16 3-8h5"/>',
    code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>'
  };
  const mark = key => `<svg class="project-mark" viewBox="0 0 24 24" aria-hidden="true">${projectMarks[key]}</svg>`;
  function filters(groups) {
    return `<div class="actions filters">${['Tümü',...groups].map((g,i)=>`<button data-filter="${g}" aria-pressed="${i===0}">${g}</button>`).join('')}</div>`;
  }
  function bindFilters(w) {
    w.addEventListener('click', e=>{
      const choice=e.target.closest('[data-filter]');
      if(!choice) return;
      w.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));
      const group=choice.dataset.filter;
      w.querySelectorAll('[data-group]').forEach(item=>item.hidden=group!=='Tümü' && item.dataset.group!==group);
      const count=w.querySelector('.portfolio output');
      if(count) count.textContent=w.querySelectorAll('article:not([hidden])').length;
    });
  }
  const panelTitle=(icon,title)=>`<header class="panelTitle"><span>${svg(icon)}</span><h2>${title}</h2></header>`;
  const apps = {
    about:{ name:'Hakkımda', icon:'user', w:590, h:505, html:() => `
      <div class="bio">
        <header class="identity">
          <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 48V16H32M12 31H26" stroke="#84edff"/><path d="M34 16V48H44C56 48 56 32 44 32H34M34 32H42C53 32 53 16 42 16" stroke="#c6baff"/></svg>
          <div><h2>${profile.name}</h2><span>Yazılım mühendisliği · Siber güvenlik</span></div>
        </header>
        <p>${profile.university} ${profile.field} Bölümünde lisans öğrencisiyim. Web uygulamaları geliştiriyor, endüstriyel ağlarda anomali tespiti üzerine çalışıyorum.</p>
        <dl>
          <div><dt>MilSOFT</dt><dd>Yaz stajımda görev takibi için Kanban panolu bir web uygulaması geliştirdim.</dd></div>
          <div><dt>Siber Vatan</dt><dd>${profile.competition}</dd></div>
        </dl>
      </div>
      <div class="actions bio-links">
        <button class="primary" data-open="projects">Projelerim</button>
        <button data-open="experience">Eğitim ve deneyim</button>
        <button data-open="certificates">Sertifikalar</button>
        <button data-open="cv">CV</button>
        <button data-open="contact">İletişim</button>
      </div>` },
    projects: { name: 'Projelerim', icon: 'projects', w: 690, h: 590, html: () => `
      <div class="portfolio">
        <header><h2>Projelerim <output aria-label="Gösterilen proje sayısı">${projects.length+1}</output></h2><a href="${github}?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub ↗</a></header>
        ${filters(['Web','Mobil','Ders','Araştırma'])}
        ${projects.map(project => `
          <article data-group="${project.group}">
            ${mark(project.mark)}<small>${project.group} / ${project.repo}</small>
            <h3><a href="${github}/${project.repo}" target="_blank" rel="noopener noreferrer">${project.title} ↗</a></h3>
            <p>${project.description}</p>
            <div class="chips">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
            <div class="project-links">
              <a class="try" href="${project.id==='os'?'./':project.id==='netwatch'?'demos/netwatch/':'demos/?id='+project.id+'&amp;lang=tr'}" target="_blank" rel="noopener noreferrer">${['os','netwatch'].includes(project.id)?'Canlı demo':'Etkileşimli önizleme'} ↗</a>
              <a href="${github}/${project.repo}#readme" target="_blank" rel="noopener noreferrer">README ↗</a>
              ${['tasks','cart'].includes(project.id)?`<a href="shots/${project.id==='tasks'?'angular':'django'}.jpg" target="_blank" rel="noopener noreferrer">Uygulama ekranı ↗</a>`:''}
              ${project.id==='csv'?'<a href="https://github.com/elifcanbakkalaras/betik_diller" target="_blank" rel="noopener noreferrer">Orijinal depo ↗</a>':''}
            </div>
            <a class="project-shot" href="shots/${project.id}.jpg" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="shots/${project.id}.jpg" alt="${project.title} · Ekran görüntüsünü büyüt"></a>
          </article>`).join('')}
        <article data-group="Araştırma">${mark('wave')}<small>Devam eden araştırma</small><h3>Endüstriyel ağlarda anomali tespiti</h3><p>Endüstriyel kontrol sistemlerinde ağ trafiğinin olağan davranıştan ne zaman saptığını araştırıyorum.</p></article>
      </div>` },
    experience: { name: 'Deneyim', icon: 'experience', w: 595, h: 640, html: () => `
      ${panelTitle('experience','Eğitim ve deneyim')}
      ${filters(['Staj','Yarışma','Eğitim'])}
      <div class="timeline">
        <section data-group="Staj"><small>${profile.internship} · Staj</small><h3>MilSOFT Yazılım Teknolojileri A.Ş.</h3>
        <p>Görev yönetim sistemine dosya ekleme, yorum ve anlık bildirim özellikleri ekledim.</p>
        <a href="${github}/${projects[0].repo}" target="_blank" rel="noopener">Görev Yönetim Sistemi ↗</a></section>
        <section data-group="Yarışma"><small>2026 · Yarışma</small><h3>Siber Vatan CTF</h3><p>${profile.competition}</p>
      <a href="https://www.linkedin.com/feed/update/urn:li:activity:7463629397066153984/" target="_blank" rel="noopener noreferrer">Yarı final paylaşımım ↗</a></section>
        <section data-group="Eğitim"><small>Eylül 2024 – Haziran 2027 (beklenen mezuniyet)</small><h3>${profile.university}</h3><p>${profile.field} · Lisans</p></section>
        <section data-group="Eğitim"><small>Eylül 2023 – Haziran 2024</small><h3>Malatya Turgut Özal Üniversitesi</h3><p>${profile.field} · Lisans · Not ortalaması 3,48</p></section>
      </div>` },
    certificates: { name:'Sertifikalar', icon:'award', w:680, h:630, html:() => `
      ${panelTitle('award','Lisanslar ve sertifikalar')}
      ${filters([...new Set(credentials.map(c=>c[1].slice(-4)))])}
      <div class="credentials">
        ${credentials.map(([title, date, issuer, label, url]) => `
          <a data-group="${date.slice(-4)}" href="${url}" target="_blank" rel="noopener noreferrer">
            <small>${svg('award')}${date}</small>
            <strong>${title}</strong>
            <span>${issuer}</span>
            <b>${label} ↗</b>
          </a>`).join('')}
      </div>
      <section class="training" data-group="2026"><h3>Diğer eğitimler</h3>
      <p>2026’da Doğu Karadeniz Kalkınma Ajansının düzenlediği 40 saatlik Beyaz Şapkalı Hacker eğitimini tamamladım.</p>
      <a href="https://www.linkedin.com/feed/update/urn:li:activity:7439277705554083840/" target="_blank" rel="noopener noreferrer">Eğitim paylaşımım ↗</a></section>` },
    contact:{ name:'İletişim', icon:'mail', w:510, h:430, html:() => `
      ${panelTitle('mail',profile.name)}
      <p>${identity}<br>Trabzon, Türkiye</p>
      <div class="channels">
        <div><a href="mailto:${profile.email}"><small>E-posta</small>${profile.email}</a><button data-copy type="button">Kopyala</button></div>
        <a href="https://www.linkedin.com/in/fatihbykl/" target="_blank" rel="noopener noreferrer"><span><small>LinkedIn</small>fatihbykl</span>↗</a>
        <a href="${github}" target="_blank" rel="noopener noreferrer"><span><small>GitHub</small>fatihbykll</span>↗</a>
      </div><div class="copy-note" role="status"></div>` },
    ctf:{ name:'CTF Notları', icon:'folder', w:680, h:610, html:() => `${panelTitle('folder','CTF Notları')}<div class="fm" data-fm></div>` },
    skills:{ name:'Yetenekler', icon:'chip', w:570, h:550, html:() => `
      ${panelTitle('chip','Yetenekler')}
      <div class="skill-list"><section><h3>${mark('code')}Yazılım geliştirme</h3><div class="chips"><span>C#</span><span>.NET Web API</span><span>Flutter</span><span>Dart</span><span>SignalR</span><span>Angular</span><span>EF Core</span><span>PostgreSQL</span><span>JWT</span></div></section><section><h3>${mark('network')}Ofansif güvenlik</h3><div class="chips"><span>Burp Suite</span><span>Metasploit</span><span>sqlmap</span><span>nmap</span><span>gobuster</span><span>hashcat / john</span></div></section><section><h3>${mark('screen')}Ortam ve betik dilleri</h3><div class="chips"><span>Kali Linux</span><span>Python</span><span>Bash</span><span>Zeek</span><span>Git</span></div></section></div>
      <div class="actions"><button data-open="projects">Projelerimi incele</button><button data-open="certificates">Sertifikalar</button></div>` },
    term:{ name:'Terminal', icon:'term', w:600, h:385, pad:false, html:() => `
      <div class="term" data-term>
        <div class="shell-head">${svg('term')}<strong>fatihOS</strong><span>~/portfolio</span><i>Yerel oturum</i></div>
        <div class="shortcuts" data-quick></div>
        <div class="o" tabindex="0" data-out role="log" aria-label="Terminal çıktısı"></div>
        <form><span class="p"><span>fatih@fatihOS:</span>~$</span><input aria-label="Komut" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Komut yaz…"><button aria-label="Çalıştır">↵</button></form>
        <div class="d" data-hint aria-live="polite"></div>
        <small>Tab · tamamla　 ↑ ↓ · geçmiş　 Esc · satırı sil</small>
      </div>` },
    cv:{ name:'CV', icon:'cv', w:720, h:850, html:() => `
      <div class="resume">
        <div class="resume-links">
          ${panelTitle('cv','Özgeçmiş')}
          <button data-zoom aria-label="Önizlemeyi büyüt" aria-pressed="false">Büyüt</button>
          <a href="CV-Fatih-Biyikli.pdf" target="_blank" rel="noopener">PDF’yi aç ↗</a>
          <a href="CV-Fatih-Biyikli.pdf" download>CV’yi indir ↓</a>
        </div>
        <div class="paperView"><a href="CV-Fatih-Biyikli.pdf" target="_blank" rel="noopener"><img src="cv-preview.png" alt="Fatih Bıyıklı özgeçmişi, PDF olarak aç"></a></div>
      </div>` },
    settings:{ name:'Ayarlar', icon:'settings', w:520, h:585, html:() => `
      ${panelTitle('settings','Kişiselleştirme')}
      <h3>Duvar kâğıdı</h3>
      <div class="papers">${[['flow','Akıntı'],['orbit','Yörünge'],['aurora','Kuzey ışıkları'],['grid','Gece ızgarası']].map(([id,label])=>`<button data-theme="${id}"><span></span>${label}</button>`).join('')}</div>
      <h3>Açılış</h3>
      <label class="startup"><span>Sonraki ziyaretlerde girişi atla</span><input type="checkbox" data-direct></label>
      <p role="status" data-save></p>` }
  };

  /* ================= PENCERE YÖNETİCİSİ ================= */
  const os = document.getElementById('os'), winsEl = document.getElementById('wins');
  function theme(name) {
    if (!['aurora','grid','flow','orbit'].includes(name)) name='flow';
    os.dataset.paper=name;
    os.classList.toggle('grid', name === 'grid');
    os.querySelectorAll('[data-theme]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.theme === name));
    });
  }
  try { theme(localStorage.getItem('fatihOS-theme')); } catch { theme('flow'); }
  os.addEventListener('click', event => {
    const button = event.target.closest('[data-theme]');
    if (!button) return;
    theme(button.dataset.theme);
    const status = os.querySelector('[data-save]');
    try {
      localStorage.setItem('fatihOS-theme', button.dataset.theme);
      status.textContent = button.textContent + ' bu tarayıcıya kaydedildi.';
    } catch { status.textContent = 'Tema yalnızca bu oturumda geçerli.'; }
  });
  const open = Object.create(null); let zTop = 10, spawn = 0;
  const activeEl = document.getElementById('active');
  document.getElementById('icons').innerHTML = Object.entries(apps).map(([k, a]) => `<button class="ico" type="button" data-open="${k}"><span class="g">${svg(a.icon)}</span>${a.name}</button>`).join('');
  function drawDock() {
    const dock = document.getElementById('dock');
    if (!dock.children.length) dock.innerHTML = Object.entries(apps).map(([k, a]) =>
      `<button type="button" data-open="${k}" class="${open[k] ? 'on' : ''}" aria-label="${a.name}" title="${a.name}">${svg(a.icon)}</button>`).join('');
    for (const b of dock.children) {
      const win = open[b.dataset.open];
      b.classList.toggle('on', !!win);
      b.classList.toggle('sleeping', !!win?.classList.contains('min'));
      b.setAttribute('aria-pressed', String(!!win?.classList.contains('top')));
    }
  }
  function focus(k, moveFocus = true) {
    Object.values(open).forEach(w => w.classList.remove('top'));
    const w = open[k]; if (!w) return;
    if(w.inert){w.getAnimations().forEach(a=>a.cancel());w.inert=false;}
    w.classList.remove('min'); w.style.zIndex = ++zTop; w.classList.add('top');
    activeEl.textContent = apps[k].name;
    updateDesk();
    drawDock();
    if (moveFocus && os.classList.contains('live')) {
      const target = k === 'term' && innerWidth > 730 ? w.querySelector('input') : w;
      target.focus({preventScroll:true});
    }
  }
  function restoreFocus() {
    const visible = Object.keys(open).filter(key => !open[key].inert && !open[key].classList.contains('min'));
    visible.sort((a,b) => open[b].style.zIndex - open[a].style.zIndex);
    if (visible.length) focus(visible[0]);
    else {
      activeEl.textContent = 'Masaüstü';
      updateDesk();
      drawDock();
      document.querySelector('#dock [aria-pressed="false"]').focus({preventScroll:true});
    }
  }
  function openApp(k) {
    if (open[k]) { focus(k); return; }
    const a = apps[k], W = os.clientWidth, H = os.clientHeight, small = innerWidth <= 730;
    const w = document.createElement('section');
    w.className = 'win'; w.dataset.app=k; w.setAttribute('aria-label', a.name);
    const ww = small ? W - 16 : Math.min(a.w, W - 140), wh = small ? H - 110 : Math.min(a.h, H - 120);
    const pref = { about:[130, 50], term:[W - ww - 40, H - wh - 80] }[k];
    const x = small ? 8 : Math.max(120, pref ? pref[0] : Math.min(W - ww - 20, (W - ww) / 2 + (spawn % 4) * 30 - 40));
    const y = small ? 38 : Math.max(40, pref ? pref[1] : Math.min(H - wh - 70, 60 + (spawn % 4) * 28));
    spawn++;
    Object.assign(w.style, { left: x + 'px', top: y + 'px', width: ww + 'px', height: wh + 'px' });
    w.innerHTML = `<div class="tb"><span class="t">${a.name}</span><button type="button" data-min aria-label="Küçült">${svg('min','width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2')}</button><button type="button" data-max aria-label="Büyüt">${svg('max','width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2')}</button><button type="button" class="x" data-close aria-label="Kapat">${svg('x','width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2')}</button></div><div class="wb"${a.pad === false ? ' style="padding:0"' : ''}>${a.html()}</div>`;
    winsEl.appendChild(w); open[k] = w;
    w.tabIndex = -1;
    const raise = () => { if (!w.classList.contains('top')) focus(k, false); };
    w.addEventListener('pointerdown', raise);
    w.addEventListener('focusin', raise);
    function dismiss(close) {
      if(w.inert) return;
      const finish=()=>{
        if(close){w.dispatchEvent(new Event("dispose"));w.remove();delete open[k];}
        else { w.classList.remove('top'); w.classList.add('min'); w.inert=false; }
        restoreFocus();
        drawDock();
      };
      if (reduce || !w.animate) return finish();
      w.inert=true;
      const icon=os.querySelector('#dock [data-open="'+k+'"]').getBoundingClientRect();
      const box=w.getBoundingClientRect();
      const dx=icon.x+icon.width/2-box.x-box.width/2,dy=icon.y-box.y-box.height/2;
      const transform=close?'translateY(6px) scale(.97)':`translate(${dx}px,${dy}px) scale(.12)`;
      const exit=w.animate([{opacity:1,transform:'none'},{opacity:0,transform}],{
        duration:close?125:210,easing:'cubic-bezier(.45,0,.65,1)'
      });
      exit.onfinish=()=>{if(w.inert) finish();};
    }
    w.querySelector('[data-close]').onclick = () => dismiss(true);
    w.querySelector('[data-min]').onclick = () => dismiss(false);
    if (k === 'cv') {
      const zoom=w.querySelector('[data-zoom]');
      zoom.onclick=()=>{
        const large=w.querySelector('.paperView').classList.toggle('large');
        zoom.textContent=large?'Sığdır':'Büyüt';
        zoom.setAttribute('aria-pressed',String(large));
        zoom.setAttribute('aria-label',large?'Önizlemeyi sığdır':'Önizlemeyi büyüt');
      };
    }
    if (k === 'contact') {
      const note=w.querySelector('.copy-note');
      w.querySelector('[data-copy]').onclick=async()=>{
        try {
          await navigator.clipboard.writeText(profile.email);
          note.textContent='E-posta adresi kopyalandı.';
        } catch {
          const selection=window.getSelection();
          const range=document.createRange();
          range.selectNodeContents(w.querySelector('.channels a').lastChild);
          selection.removeAllRanges();
          selection.addRange(range);
          note.textContent='Adres seçildi. Kopyala komutunu kullanabilirsin.';
        }
      };
    }
    if (k === 'settings') {
      theme(os.dataset.paper);
      const direct = w.querySelector('[data-direct]');
      direct.checked = directStart;
      direct.onchange = () => {
        const status = w.querySelector('[data-save]');
        try {
          localStorage.setItem('fatihOS-direct', String(direct.checked));
          directStart = direct.checked;
          status.textContent = 'Tercihin bu tarayıcıya kaydedildi.';
        } catch {
          direct.checked = directStart;
          status.textContent = 'Tarayıcı tercihini kaydedemedi.';
        }
      };
    }
    const maximize = w.querySelector('[data-max]');
    maximize.onclick = () => {
      const before=w.getBoundingClientRect();
      const full = w.classList.toggle('full');
      const after=w.getBoundingClientRect();
      if(!reduce && w.animate) w.animate([
        {transformOrigin:'0 0',transform:`translate(${before.x-after.x}px,${before.y-after.y}px) scale(${before.width/after.width},${before.height/after.height})`},
        {transformOrigin:'0 0',transform:'none'}
      ],{duration:210,easing:'cubic-bezier(.2,.75,.25,1)'});
      maximize.setAttribute('aria-label', full ? 'Önceki boyut' : 'Büyüt');
    };
    w.querySelector('.tb').ondblclick = e => {
      if (innerWidth > 730 && !e.target.closest('button')) maximize.click();
    };
    if(w.querySelector('.filters')) bindFilters(w);
    drag(w);
    if (k === 'ctf') fileManager(w.querySelector('[data-fm]'));
    if (k === 'term') terminal(w);
    focus(k);
  }
  function drag(w) {
    const tb = w.querySelector('.tb');
    tb.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || w.classList.contains('full') || innerWidth <= 730) return;
      const sx = e.clientX, sy = e.clientY, ox = w.offsetLeft, oy = w.offsetTop;
      tb.setPointerCapture(e.pointerId);
      const mv = ev => {
        const nx = Math.max(0, Math.min(os.clientWidth - w.offsetWidth, ox + ev.clientX - sx));
        const ny = Math.max(30, Math.min(os.clientHeight - 80 - w.offsetHeight, oy + ev.clientY - sy));
        w.style.left = nx + 'px'; w.style.top = ny + 'px';
      };
      const up = () => { tb.removeEventListener('pointermove', mv); tb.removeEventListener('pointerup', up); };
      tb.addEventListener('pointermove', mv); tb.addEventListener('pointerup', up);
    });
  }
  os.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return;
    const win = open[b.dataset.open];
    if (b.closest('#dock') && win?.classList.contains('top')) win.querySelector('[data-min]').click();
    else openApp(b.dataset.open); });

  /* ---- CTF dosya yöneticisi ---- */
  function fileManager(el) {
    const cats = ['Tümü', ...new Set(posts.map(p=>p.cat))];
    el.innerHTML = `<nav aria-label="Kategoriler">${cats.map(c=>`<button data-cat="${c}">${c}</button>`).join('')}</nav>
      <div class="files"><div class="find"><input type="search" aria-label="Not ara" placeholder="Başlık veya dosya adı"><span role="status"></span></div><div class="list"></div></div>`;
    const search=el.querySelector('input'), list=el.querySelector('.list'), bar=el.querySelector('.find');
    let category='Tümü', offset=0;
    const fold=text=>text.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    function draw() {
      bar.hidden=false;
      el.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===category)));
      const query=fold(search.value.trim());
      const items=posts.filter(p=>(category==='Tümü'||p.cat===category)&&fold(p.title+' '+p.f).includes(query));
      bar.querySelector('span').textContent=items.length+' not';
      list.innerHTML=items.map(p=>`<button class="f" data-doc="${posts.indexOf(p)}"><b>${p.title}</b><em>${p.cat}</em><small>${p.f}</small></button>`).join('') || '<p>Not bulunamadı.</p><button class="back" data-reset>Filtreleri temizle</button>';
      list.scrollTop=0;
    }
    search.oninput=draw;
    el.onclick=e=>{
      const b=e.target.closest('button');
      if(!b) return;
      if(b.hasAttribute('data-doc')){
        const doc=posts[b.dataset.doc];
        offset=list.scrollTop;
        bar.hidden=true;
        list.innerHTML=`<div class="doc"><button class="back" data-back="${b.dataset.doc}">← Listeye dön</button><div class="meta">${doc.f}</div><h2>${doc.title}</h2><p>${doc.desc}</p><div class="chips"><span>${doc.cat}</span><span>Hackviser</span></div></div>`;
        list.scrollTop=0;
        list.querySelector('button').focus();
      }else if(b.hasAttribute('data-back')){
        draw();
        list.scrollTop=offset;
        list.querySelector('[data-doc="'+b.dataset.back+'"]').focus({preventScroll:true});
      }else{
        category=b.dataset.cat||'Tümü';
        if(b.hasAttribute('data-reset')) {search.value='';search.focus();}
        draw();
      }
    };
    draw();
  }

  /* ---- terminal ---- */
  function terminal(w) {
    const box = w.querySelector('[data-term]');
    const out = box.querySelector('[data-out]');
    const input = box.querySelector('input');
    const hint = box.querySelector('[data-hint]');
    const history = [];
    let cursor = 0;
    let draft = '';
    const files = {'cv.pdf':'cv', 'about.txt':'about', 'skills.txt':'skills', 'projects.txt':'projects', 'experience.txt':'experience', 'certificates.txt':'certificates', 'contact.txt':'contact'};
    function print(text, style = '') {
      const row = document.createElement('div');
      row.className = style;
      row.textContent = text;
      out.append(row);
      return row;
    }
    function link(label, url) {
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.textContent = label + ' ↗';
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      print('').append(anchor);
    }
    function buttons(parent, options) {
      for (const [label, command] of options) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.command = command;
        button.textContent = label;
        parent.append(button);
      }
    }
    const commands = {
      help() {
        print('Portfolyo   whoami · projects · skills · cv · contact');
        print('Bağlantılar email · github · linkedin');
        print('Dosyalar    ls · ls ctf · cat <dosya>');
        print('Oturum      date · history · clear · exit');
        print('Uygulama açmak için bir seçenek seç veya open <ad> yaz.', 'd');
        buttons(print('', 'shortcuts'), Object.keys(apps).map(key => [key, 'open ' + key]));
      },
      whoami: () => print(profile.name + '\n' + identity + '\nSiber güvenlik · Trabzon'),
      projects: () => projects.forEach(item => link(item.title, github + '/' + item.repo)),
      skills: () => openApp('skills'),
      cv: () => openApp('cv'),
      github: () => link(github, github),
      linkedin: () => link('linkedin.com/in/fatihbykl', 'https://www.linkedin.com/in/fatihbykl/'),
      email: () => link(profile.email, 'mailto:' + profile.email),
      contact() {
        commands.email();
        commands.github();
        commands.linkedin();
      },
      ls: () => buttons(print('', 'shortcuts'), [...Object.keys(files).map(file => [file, 'cat ' + file]), ['ctf/', 'ls ctf']]),
      'ls ctf': () => buttons(print('', 'shortcuts'), posts.map(post => [post.f, 'cat ctf/' + post.f])),
      date: () => print(new Date().toLocaleString('tr-TR')),
      history: () => print(history.map((item, i) => (i + 1) + '  ' + item).join('\n')),
      clear: () => out.replaceChildren(),
      exit: () => w.querySelector('[data-close]').click()
    };
    const candidates = [
      ...Object.keys(commands), ...Object.keys(apps).map(key => 'open ' + key),
      ...Object.keys(files).map(file => 'cat ' + file), ...posts.map(post => 'cat ctf/' + post.f)
    ];
    function run(command) {
      if (Object.hasOwn(commands, command)) return commands[command]();
      const [verb, arg] = command.split(' ');
      if (verb === 'open' && Object.hasOwn(apps, arg)) return openApp(arg);
      if (verb === 'cat') {
        if (Object.hasOwn(files, arg)) return openApp(files[arg]);
        const post = posts.find(item => arg === item.f || arg === 'ctf/' + item.f);
        return post ? print(post.title + '\n' + post.desc) : print('Dosya bulunamadı. ls ile dosyaları listele.', 'e');
      }
      if (verb === 'sudo') return print('Bu masaüstünde herkes misafir. ☕', 'd');
      print(verb === 'open' ? 'Uygulama bulunamadı. help ile seçenekleri gör.' : 'Komut bulunamadı. help ile komutları gör.', 'e');
    }
    // Çıktı alanı daraldığında son okunan satırı görünür tut.
    let previousHeight = out.clientHeight;
    let followEnd = true;
    out.addEventListener('scroll', () => {
      followEnd = out.scrollHeight - out.scrollTop - out.clientHeight < 3;
    });
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(() => {
        if (!out.clientHeight) return;
        if (followEnd && out.clientHeight < previousHeight) out.scrollTop = out.scrollHeight;
        previousHeight = out.clientHeight;
      });
      observer.observe(out);
      w.addEventListener('dispose', () => observer.disconnect(), {once:true});
    }
    function submit(raw) {
      const command = raw.trim().replace(/\s+/g, ' ');
      if (!command) return;
      history.push(command);
      if (history.length > 100) history.shift();
      cursor = history.length;
      draft = input.value = hint.textContent = '';
      const promptLine = print('fatih@fatihOS:~$ ' + command, 'p');
      run(command);
      out.scrollTop = promptLine.isConnected ? promptLine.offsetTop - 6 : 0;
      followEnd = out.scrollHeight - out.scrollTop - out.clientHeight < 3;
      if (w.classList.contains('top') && w.isConnected) input.focus({preventScroll:true});
      else input.blur();
    }
    buttons(box.querySelector('[data-quick]'), [['help','help'],['whoami','whoami'],['projects','projects'],['contact','contact'],['cv','cv'],['clear','clear']]);
    box.querySelector('form').onsubmit = event => {
      event.preventDefault();
      submit(input.value);
    };
    box.onclick = event => {
      const button = event.target.closest('[data-command]');
      if (button) submit(button.dataset.command);
      else if (!event.target.closest('a,button,.o:not(:empty)') && !window.getSelection().toString()) input.focus({preventScroll:true});
    };
    input.oninput = () => { hint.textContent = ''; };
    input.onkeydown = event => {
      const key = event.key;
      if (key === 'Tab' && !event.shiftKey && input.value.trim()) {
        const matches = candidates.filter(value => value.startsWith(input.value.trimStart()));
        if (!matches.length || matches.includes(input.value)) return;
        event.preventDefault();
        if (matches.length === 1) {
          input.value = matches[0];
          hint.textContent = '';
        } else {
          hint.textContent = matches.join('   ');
          out.scrollTop = promptLine.isConnected ? promptLine.offsetTop - 6 : 0;
        }
      } else if (key === 'ArrowUp' || key === 'ArrowDown') {
        event.preventDefault();
        if (cursor === history.length) draft = input.value;
        cursor = Math.max(0, Math.min(history.length, cursor + (key === 'ArrowUp' ? -1 : 1)));
        input.value = history[cursor] ?? draft;
        input.setSelectionRange(input.value.length, input.value.length);
        hint.textContent = '';
      } else if (event.ctrlKey && key.toLowerCase() === 'l') {
        event.preventDefault();
        commands.clear();
      } else if (key === 'Escape') {
        input.value = hint.textContent = '';
        cursor = history.length;
      }
    };
  }

  // küçük ekrana geçilince pencereleri sığdır
  function reflow() {
    const W = os.clientWidth, H = os.clientHeight;
    if (innerWidth <= 730) return;
    for (const [key, w] of Object.entries(open)) {
      const width = Math.min(apps[key].w, W - 140);
      const height = Math.min(apps[key].h, H - 120);
      const mobileOrigin = w.style.left === '8px' && w.style.top === '38px';
      const left = mobileOrigin ? (W - width + 100)/2 : Math.max(0, Math.min(parseFloat(w.style.left), W - width - 10));
      const top = Math.max(32, Math.min(parseFloat(w.style.top), H - height - 75));
      Object.assign(w.style, {width: width+'px', height: height+'px', left: left+'px', top: top+'px'});
    }
  }
  const deskButton=document.getElementById('showDesk');
  let parked=[];
  function updateDesk(){
    const restore=!os.querySelector('.win.top');
    deskButton.title=restore?(parked.length?'Pencereleri geri getir':'Hakkımda’yı aç'):'Masaüstünü göster';
    deskButton.setAttribute('aria-label',deskButton.title);
  }
  deskButton.onclick=()=>{
    const visible=Object.keys(open).filter(k=>!open[k].classList.contains('min')&&!open[k].inert);
    if(visible.length){
      parked=visible.sort((a,b)=>open[a].style.zIndex-open[b].style.zIndex);
      parked.forEach(k=>{open[k].classList.remove('top');open[k].classList.add('min');});
      activeEl.textContent='Masaüstü';
    } else {
      const keys=parked.filter(k=>open[k]);
      parked=[];
      keys.forEach(k=>focus(k,false));
      if(!keys.length) openApp('about');
    }
    updateDesk();
    drawDock();
  };
  const clock = document.getElementById('clock');
  const tick = () => {
    document.getElementById('today').textContent=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'short',weekday:'short'});
    clock.textContent = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); };
  tick(); setInterval(tick, 15000);
  drawDock();

  /* ================= SAHNE / KAMERA =================
     Son karedeki iç ekran köşeleri (960 × 540 referans). */
  const IW = 960, IH = 540;
  const quad = [[323,240],[645,241],[645,433],[321,432]];
  const first = document.getElementById('first');
  const second = document.getElementById('second');
  const still = document.getElementById('still');

  // Her klipte yalnızca son istenen kareye git. Sınırda komşu klibi hazır tut.
  function bindVideo(video) {
    let desiredTime = -1;
    function seek() {
      if (desiredTime < 0 || !video.readyState || video.seeking) return;
      if (Math.abs(video.currentTime - desiredTime) > .001) video.currentTime = desiredTime;
    }
    video.addEventListener('loadedmetadata', seek);
    video.addEventListener('seeked', seek);
    return progress => {
      const next = Math.round(71 * clamp(progress)) / 24;
      if (next === desiredTime) return;
      desiredTime = next;
      seek();
    };
  }
  const seekFirst = bindVideo(first);
  const seekSecond = bindVideo(second);
  const intro = document.getElementById('intro'), stage = document.getElementById('stage'), cam = document.getElementById('cam');

  const bezel = document.getElementById('bezel'), glare = document.getElementById('glare');
  const cap = document.getElementById('cap'), hint = document.getElementById('hint'), skip = document.getElementById('skip');
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
  const sm = t => t*t*(3 - 2*t);
  const lerp = (a, b, t) => a + (b - a) * t;
  const screenCenter = corners => corners.reduce(
    ([x, y], [cornerX, cornerY]) => [x + cornerX / 4, y + cornerY / 4], [0, 0]
  );
  const [screenX, screenY] = screenCenter(quad);
  let directStart = false;
  try { directStart = localStorage.getItem('fatihOS-direct') === 'true'; } catch {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function homography(w, h, q) {
    const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = q;
    const dx1 = x1-x2, dx2 = x3-x2, dy1 = y1-y2, dy2 = y3-y2, sx = x0-x1+x2-x3, sy = y0-y1+y2-y3;
    const den = dx1*dy2 - dx2*dy1;
    const g = (sx*dy2 - dx2*sy) / den, k = (dx1*sy - sx*dy1) / den;
    const a = x1-x0+g*x1, b = x3-x0+k*x3, d = y1-y0+g*y1, e = y3-y0+k*y3;
    return `matrix3d(${a/w},${d/w},0,${g/w},${b/h},${e/h},0,${k/h},0,0,1,0,${x0},${y0},0,1)`;
  }

  let G = null;                                   // ölçüler: yalnızca boyut değişince hesaplanır
  function layout() {
    const vw = stage.clientWidth, vh = stage.clientHeight;
    const L = Math.max(10, vw*.012), T = Math.max(14, vw*.016), Bt = Math.max(26, vw*.026);
    const OW = vw - 2*L, OH = vh - T - Bt;
    os.style.width = OW + 'px'; os.style.height = OH + 'px';
    const s = Math.max(vw / IW, vh / IH);
    const fx = 650;
    const ox = Math.min(0, Math.max(vw - IW*s, vw*.5 - fx*s));

    cam.style.width = IW*s + 'px'; cam.style.height = IH*s + 'px';
    G = { vw, vh, L, T, OW, OH, s, ox, top: intro.offsetTop, total: intro.offsetHeight - vh };
    reflow();
  }
  const target = () => {
    const distance = scrollY - G.top;
    if (reduce || distance >= G.total - 1) return 1;
    return clamp(distance / G.total);
  };
  let cur = -1, raf = 0, last = {};
  const set = (el, k, v) => { const id = el.id + k; if (last[id] !== v) { last[id] = v; el.style[k] = v; } };
  function loop() {
    const t = target();
    cur = reduce || cur < 0 ? t : cur + (t - cur) * .20;     // atalet: kaydırma adımlarını yumuşatır
    if (Math.abs(t - cur) < .0004) cur = t;
    frame(cur);
    raf = cur === t ? 0 : requestAnimationFrame(loop);
  }
  function loadShot(asset) {
    if (asset.hasAttribute('src')) return;
    asset.addEventListener('error', () => {
      if (!os.classList.contains('live')) scrollTo({top:G.top+G.total,behavior:'instant'});
    }, {once:true});
    asset.src=asset.dataset.src;
  }
  // Ağ yavaşsa sonraki görüntü hazır olana kadar önceki kareyi koru.
  let secondReady=false;
  second.addEventListener('loadeddata',()=>{secondReady=true; kick();});
  still.addEventListener('load',()=>kick());
  function frame(p) {
    const { vw, vh, L, T, OW, OH, s, ox } = G;

    const ui = (1 - clamp(p / .06)).toFixed(3);
    if (p < 1) {
      loadShot(first);
      if (p > 0) {
        loadShot(second);
        loadShot(still);
      }
    }
    set(cap, 'opacity', ui); set(hint, 'opacity', ui);
    set(skip, 'visibility', p >= .76 ? 'hidden' : 'visible');
    set(hint,'visibility',p >= .06 ? 'hidden' : 'visible');
    const join = .36;
    const end = .70;
    const secondProgress = clamp((p - join) / (end - join));
    if (p < join + .04) seekFirst(p / join);
    if (p > join - .04 && p < end + .04) seekSecond(secondProgress);
    const showStill = p >= end && still.naturalWidth > 0;
    const showSecond = !showStill && p >= join && second.videoWidth > 0 && secondReady;
    set(first, 'visibility', !showSecond && !showStill ? 'visible' : 'hidden');
    set(second, 'visibility', showSecond ? 'visible' : 'hidden');
    set(still, 'visibility', showStill ? 'visible' : 'hidden');

    const dive = sm(clamp((p - .75) / .25));
    const k = 1 + .65 * dive;
    const cx = screenX*s, cy = screenY*s;
    const centered = Math.min(0, Math.max(vw - IW*s, vw/2 - cx));
    const pan = sm(clamp(secondProgress * 1.8));
    const cameraX = lerp(lerp(ox, centered, pan), L + OW/2 - cx, dive);
    const bottomAligned = Math.max(vh - IH*s, Math.min(0, vh * .60 - cy));
    const cameraY = lerp(bottomAligned, T + OH/2 - cy, dive);
    const tx = Math.min(cx*(k - 1), Math.max(vw - IW*s*k + cx*(k - 1), cameraX));
    const ty = Math.min(cy*(k - 1), Math.max(vh - IH*s*k + cy*(k - 1), cameraY));
    set(cam, 'transformOrigin', `${cx}px ${cy}px`);
    set(cam, 'transform', `translate(${tx}px,${ty}px) scale(${k})`);
    if (p < end) {
      set(os,'visibility','hidden');
      set(cam,'visibility','visible');
      set(bezel,'opacity','0');
      set(glare,'opacity','1');
      if (!os.inert) os.inert = true;
      os.classList.remove('live');
      return;
    }
    const projected = quad.map(([x, y]) => [tx + cx + (x*s - cx) * k, ty + cy + (y*s - cy) * k]);

    // Dalışın başında perspektifi düzleştir. Kalan yaklaşma düzlemde ilerler.
    const flat = sm(clamp((p - .75) / .10));
    const [topLeft, topRight, bottomRight, bottomLeft] = projected;
    const left = (topLeft[0] + bottomLeft[0]) / 2;
    const right = (topRight[0] + bottomRight[0]) / 2;
    const top = (topLeft[1] + topRight[1]) / 2;
    const bottom = (bottomLeft[1] + bottomRight[1]) / 2;
    const expand = sm(clamp((p - .78) / .22));
    const x = lerp(left, L, expand), y = lerp(top, T, expand);
    const width = lerp(right - left, OW, expand);
    const height = lerp(bottom - top, OH, expand);
    const rect = [[x,y],[x+width,y],[x+width,y+height],[x,y+height]];
    const live = p >= 1;
    set(os,'visibility','visible');
    os.style.opacity = String(sm(clamp((p - .70) / .05)));
    os.style.left = live ? `${L}px` : '0px';
    os.style.top = live ? `${T}px` : '0px';
    if (flat < 1) {
      const corners = projected.map(([px, py], i) => [lerp(px, rect[i][0], flat), lerp(py, rect[i][1], flat)]);
      os.style.transform = homography(OW, OH, corners);
    } else {
      os.style.transform = live ? 'none' : `translate(${x}px,${y}px) scale(${width / OW},${height / OH})`;
    }
    if (os.inert === live) os.inert = !live;
    os.classList.toggle('live', live);
    const frameOpacity = sm(clamp((p - .78) / .14));
    set(cam, 'visibility', frameOpacity >= 1 ? 'hidden' : 'visible');
    set(bezel, 'opacity', String(frameOpacity));
    set(glare, 'opacity', String(1 - sm(clamp((p - .73) / .08))));

  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { const desktop = os.classList.contains('live') || scrollY >= G.top + G.total - 1;
    layout();
    if (desktop && !reduce) {
      scrollTo({top:G.top + G.total, behavior:'instant'});
      cur=1;
      frame(cur);
    }
    kick(); });
  skip.addEventListener('click', () => {
    scrollTo({top:G.top + G.total, behavior:'instant'});
    cur=1;
    frame(cur);
    os.querySelector('.win.top, #dock button')?.focus({preventScroll:true});
  });
  if (reduce) intro.style.height = 'auto';
  layout();
  if ((directStart || location.hash==='#desktop') && !reduce) {
    history.scrollRestoration = 'manual';
    scrollTo({top:G.top + G.total, behavior:'instant'});
  }
  cur = target(); frame(cur);
  if (os.clientWidth > 1250 && os.clientHeight > 640) openApp('term');
  openApp('about');

}
