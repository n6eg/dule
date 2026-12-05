const HERO_SLIDES = [
  {
    title: 'Avengers: Doomsday (2026)',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rObL4of4eFA8yWaN9pRFo9aOVNi.jpg'
  },
  {
    title: 'Spider-Man: Brand New Day (2026)',
    backdrop: 'https://image.tmdb.org/t/p/w1280/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg'
  },
  {
    title: 'Dune: Part Three (2026)',
    backdrop: 'https://image.tmdb.org/t/p/w1280/i5E9H7Ik0u61ylDDTbmUpTL3Yw.jpg'
  },
  {
    title: 'The Odyssey (2026)',
    backdrop: 'https://image.tmdb.org/t/p/w1280/c7btGYblBnfAaw713WvFM0Kimc7.jpg'
  },
  {
    title: 'Breaking Bad (2008)',
    backdrop: 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg'
  }
];

const SHOWCASE_WIDES = [
  { title: 'Avengers: Doomsday', meta: '2026 • Feature', img: 'https://image.tmdb.org/t/p/w780/rObL4of4eFA8yWaN9pRFo9aOVNi.jpg' },
  { title: 'Spider-Man: Brand New Day', meta: '★ 8.4', img: 'https://image.tmdb.org/t/p/w780/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg' },
  { title: 'Dune: Part Three', meta: '2026 • Sci-Fi', img: 'https://image.tmdb.org/t/p/w780/i5E9H7Ik0u61ylDDTbmUpTL3Yw.jpg' },
  { title: 'The Odyssey', meta: '★ 8.0', img: 'https://image.tmdb.org/t/p/w780/c7btGYblBnfAaw713WvFM0Kimc7.jpg' },
  { title: 'The Hunger Games: Sunrise on the Reaping', meta: '★ 7.7', img: 'https://image.tmdb.org/t/p/w780/aqFZcr2dxSZ2UwWSo1WC6C0rwDf.jpg' },
  { title: 'Breaking Bad', meta: '★ 9.0', img: 'https://image.tmdb.org/t/p/w780/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg' },
  { title: 'Clayface', meta: '★ 7.5', img: 'https://image.tmdb.org/t/p/w780/f1TVhqJJdxMvUsUDuKHS0ekgYkk.jpg' },
  { title: 'Dragon Ball Super: Beerus', meta: '★ 9.6', img: 'https://image.tmdb.org/t/p/w780/kIDWT8gOEu6AufLKvT3Zq0gRodh.jpg' }
];

const SHOWCASE_POSTERS = [
  { title: 'Avengers: Doomsday', img: 'https://image.tmdb.org/t/p/w342/sLYCyO58UvBuBtbHTQjPCCgJ4dG.jpg' },
  { title: 'Dune: Part Three', img: 'https://image.tmdb.org/t/p/w342/glt0v4I89rMWstDNCaFXc5SNyO1.jpg' },
  { title: 'Spider-Man: Brand New Day', img: 'https://image.tmdb.org/t/p/w342/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg' },
  { title: 'The Odyssey', img: 'https://image.tmdb.org/t/p/w342/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg' },
  { title: 'Breaking Bad', img: 'https://image.tmdb.org/t/p/w342/anFx9aTOOYqgS3v7x3R84Kz67ly.jpg' },
  { title: 'Dragon Ball Super', img: 'https://image.tmdb.org/t/p/w342/AojgldgsOlzZV8ahyOzaiAjJWvV.jpg' },
  { title: 'The Hunger Games', img: 'https://image.tmdb.org/t/p/w342/5ffVOGY3x3Sn3jovzvycJeizpks.jpg' },
  { title: 'Whalefall', img: 'https://image.tmdb.org/t/p/w342/vjTYUTgh9nO88i6HZ4YPRhiFL05.jpg' },
  { title: 'Street Fighter', img: 'https://image.tmdb.org/t/p/w342/dJPT2Uf12X6aFg8i5N67NTpIZ9t.jpg' }
];

const I18N = {
  en: {
    nav_preview: 'Preview',
    nav_catalog: 'Showcase',
    nav_howto: 'How to Use',
    nav_features: 'Features',
    nav_faq: 'FAQ',
    nav_dl: 'Download .exe',
    hero_pill: 'Windows 10 & 11 (x64) • Official .exe Installer',
    hero_title: 'Your personal cinema, engineered for Windows.',
    hero_desc: 'A sleek dark desktop app combining a rich visual library, isolated personal profiles, live subtitle customization, and a single-window MPV player — ready in one clean installer.',
    cta_dl: 'Download Dule-Setup-1.1.0.exe',
    cta_guide: 'How to Use',
    meta_size: '139.5 MB Windows x64',
    tour_eyebrow: 'Interactive Tour',
    tour_title: 'Explore every screen before you install',
    tour_sub: "Switch tabs below to inspect Dule's home showcase, Top 10 & catalog, live subtitle studio, and isolated profiles.",
    tab_home: 'Home & Studios',
    tab_catalog: 'Top 10 & Series',
    tab_player: 'MPV & Subtitles',
    tab_profiles: 'Profiles & Offline',
    cat_eyebrow: 'Rich Visual Catalog',
    cat_title: 'Movies, Series & Collections at a glance',
    cat_sub: 'Clean widescreen 16:9 cards, poster grids, studio hubs, and instant detail pages.',
    how_eyebrow: 'Step-by-Step Guide',
    how_title: 'How to get started with Dule',
    how_sub: 'Up and running in less than a minute — zero extra setup or runtimes required.',
    s1_t: 'Download & Install (.exe)',
    s1_d: 'Click the download button to get Dule-Setup-1.1.0.exe, run the setup wizard, and open Dule directly from your Desktop shortcut.',
    s2_t: 'Create or Switch Profile',
    s2_d: 'Click the profile pill at the bottom-left of the sidebar to create separate profiles with independent watchlists and history.',
    s3_t: 'Pick a Title or Local File',
    s3_d: 'Browse categories or search any title, then play from your configured addons, custom media URLs, or saved offline files.',
    s4_t: 'Customize Subtitles & F11',
    s4_d: 'Open the CC studio card during playback to adjust subtitle size, offset, and style live, and press F11 to lock fullscreen.',
    kb_title: 'Built-in Player Shortcuts',
    kb_sub: 'Instant keyboard control inside the embedded MPV player window.',
    k_f11: 'Toggle Fullscreen Lock',
    k_space: 'Play / Pause',
    k_seek: 'Seek ±5s',
    k_vol: 'Volume',
    k_mute: 'Mute Audio',
    feat_eyebrow: 'Core Architecture',
    feat_title: 'Everything crafted for speed and clarity',
    b1_t: 'Single-Window Embedded Video Player',
    b1_d: 'Video renders natively inside the Dule desktop window with smooth D3D11 playback, custom rounded region cutouts for floating panels, and zero duplicate popup windows.',
    b2_t: 'Live Subtitle Styling',
    b2_d: 'Adjust Arabic/English subtitle font size, opacity, shadow, position, and sync delay in real time.',
    b3_t: 'Isolated Profiles',
    b3_d: "Keep each person's Continue Watching row, favorites, accent theme, and playback history separate.",
    b4_t: 'Desktop Media Folder',
    b4_d: 'Manage saved videos automatically inside Desktop\\Dule Downloads and play them anytime offline.',
    b5_t: 'Lightweight, Zero-Lag Interface',
    b5_d: 'Non-blocking home loading, collapsible sidebar, smooth scrolling carousels, and optional Discord Rich Presence status.',
    faq_title: 'Frequently Asked Questions',
    q1_t: 'What file do I download to install Dule?',
    q1_d: 'Only one Windows installer is needed: Dule-Setup-1.1.0.exe (139.5 MB). It bundles everything Dule needs and sets up your Desktop shortcut automatically.',
    q2_t: 'What if Windows Defender SmartScreen shows a prompt?',
    q2_d: "Because independent personal builds don't carry a paid commercial certificate, click More info and then Run anyway, or verify the SHA-256 hash shown below.",
    q3_t: 'How does F11 fullscreen work?',
    q3_d: "Pressing F11 locks fullscreen mode so closing floating subtitle/source panels won't accidentally exit fullscreen. Press F11 again whenever you want to return to windowed mode.",
    q4_t: 'Does updating overwrite my watch history or profiles?',
    q4_d: 'No. Running the new installer updates the app binaries cleanly while preserving all your profiles, watchlists, settings, and downloaded files.',
    dl_tag: 'Official Windows Build',
    dl_desc: 'Windows 10 & 11 (64-bit) • Packaged with integrated MPV Engine & Desktop Shortcut.',
    copy_sha: 'Copy SHA-256',
    copied: 'Copied!',
    dl_btn: 'Download .exe (139.5 MB)'
  },
  ar: {
    nav_preview: 'معاينة الواجهة',
    nav_catalog: 'المكتبة',
    nav_howto: 'طريقة الاستخدام',
    nav_features: 'المميزات',
    nav_faq: 'الأسئلة الشائعة',
    nav_dl: 'تحميل .exe',
    hero_pill: 'ويندوز 10 و 11 (x64) • ملف تثبيت رسمي .exe',
    hero_title: 'سينماك الشخصية على ويندوز، بتصميم متكامل وسلس.',
    hero_desc: 'تطبيق سطح مكتب داكن وأنيق يجمع مكتبة بصرية منظمة، وتعدد البروفايلات، وتخصيص الترجمة مباشرة، ومشغّل MPV مدمج داخل نافذة واحدة عبر ملف تثبيت واحد.',
    cta_dl: 'تحميل Dule-Setup-1.1.0.exe',
    cta_guide: 'كيف تستخدم التطبيق',
    meta_size: '139.5 MB • ويندوز x64',
    tour_eyebrow: 'جولة تفاعلية',
    tour_title: 'استعرض شاشات التطبيق قبل التثبيت',
    tour_sub: 'تنقّل بين التبويبات لمشاهدة الرئيسية، قائمة Top 10، استوديو الترجمة، وإدارة البروفايلات.',
    tab_home: 'الرئيسية والاستوديوهات',
    tab_catalog: 'Top 10 والمسلسلات',
    tab_player: 'المشغّل والترجمة',
    tab_profiles: 'البروفايلات والأوفلاين',
    cat_eyebrow: 'تصفح بصري غني',
    cat_title: 'أفلام ومسلسلات وسلاسل مرتبة بوضوح',
    cat_sub: 'بطاقات عريضة 16:9، بوسترات عالية الدقة، وصفحات تفاصيل متكاملة بدون تعليق.',
    how_eyebrow: 'دليل الاستخدام',
    how_title: 'كيف تبدأ استخدام Dule في دقائق',
    how_sub: 'خطوات بسيطة وسريعة — كل شيء مدمج داخل ملف التثبيت ولا يتطلب أي برامج إضافية.',
    s1_t: '1. التحميل والتثبيت (.exe)',
    s1_d: 'حمّل ملف Dule-Setup-1.1.0.exe وشغّله لتثبيت التطبيق وإنشاء اختصار Dule تلقائياً على سطح المكتب.',
    s2_t: '2. أنشئ أو اختر بروفايلك',
    s2_d: 'اضغط على أيقونة البروفايل أسفل الشريط الجانبي لإنشاء ملف شخصي مستقل يحتفظ بقوائمك وسجل مشاهداتك.',
    s3_t: '3. اختر العمل أو ملفك المحلي',
    s3_d: 'تصفح التصنيفات أو ابحث بالاسم ثم شغّل من الإضافات المهيأة أو روابطك أو ملفات الفيديو المحفوظة على جهازك.',
    s4_t: '4. تحكّم بالترجمة و F11',
    s4_d: 'خصّص حجم وموقع الترجمة مباشرة من بطاقة CC، واستخدم F11 لتثبيت وضع ملء الشاشة دون خروج مفاجئ.',
    kb_title: 'اختصارات المشغّل المدمج',
    kb_sub: 'تحكم فوري بلوحة المفاتيح داخل نافذة الفيديو المدمجة.',
    k_f11: 'قفل / فتح ملء الشاشة',
    k_space: 'تشغيل / إيقاف مؤقت',
    k_seek: 'تقديم / ترجيع 5 ثوانٍ',
    k_vol: 'رفع / خفض الصوت',
    k_mute: 'كتم الصوت',
    feat_eyebrow: 'البنية والأداء',
    feat_title: 'مصمم للسرعة والسلاسة اليومية',
    b1_t: 'مشغّل MPV مدمج في نفس النافذة',
    b1_d: 'عرض الفيديو بسلاسة داخل نافذة التطبيق مباشرة مع قصّ دائري نظيف لقوائم التحكم دون نوافذ منبثقة مزعجة.',
    b2_t: 'استوديو ترجمة مباشر (CC)',
    b2_d: 'عدّل حجم الخط والخلفية والحدود والارتفاع وتوقيت الترجمة لحظياً أثناء المشاهدة.',
    b3_t: 'تعدد البروفايلات المستقلة',
    b3_d: 'كل بروفايل يحتفظ بصف متابعة المشاهدة والمفضلة واللغة والثيم الخاص به بشكل منفصل تماماً.',
    b4_t: 'مجلد وسائط سطح المكتب',
    b4_d: 'إدارة ملفات الفيديو المحفوظة تلقائياً في Desktop\\Dule Downloads وتشغيلها في أي وقت بدون إنترنت.',
    b5_t: 'واجهة داكنة خفيفة وسريعة',
    b5_d: 'تحميل متدرج بدون حجب للشاشة مع شريط جانبي قابل للطي ودعم اختياري لحالة Discord.',
    faq_title: 'الأسئلة الشائعة',
    q1_t: 'ما هو الملف المطلوب لتثبيت التطبيق؟',
    q1_d: 'ملف تثبيت واحد فقط لويندوز: Dule-Setup-1.1.0.exe بحجم 139.5 MB، يشمل المشغّل وجميع المكتبات.',
    q2_t: 'ماذا أفعل إذا ظهر تنبيه Windows SmartScreen؟',
    q2_d: 'لأن النسخة شخصية بدون شهادة توقيع تجارية، اضغط على More info ثم Run anyway، ويمكنك التحقق من بصمة SHA-256 بالأسفل.',
    q3_t: 'كيف يعمل وضع ملء الشاشة F11؟',
    q3_d: 'عند الضغط على F11 يبقى وضع ملء الشاشة ثابتاً حتى لو فتحت أو أغلقت نوافذ الترجمة، ولا يُلغى إلا بالضغط على F11 مرة أخرى.',
    q4_t: 'هل يحذف التحديث سجل المشاهدة أو البروفايلات؟',
    q4_d: 'لا، التثبيت يحدّث ملفات التطبيق فقط مع بقاء جميع البروفايلات وقوائم المشاهدة والملفات المحفوظة كما هي.',
    dl_tag: 'الإصدار الرسمي لويندوز',
    dl_desc: 'ويندوز 10 و 11 (64-bit) • مدمج معه محرك MPV واختصار سطح المكتب.',
    copy_sha: 'نسخ SHA-256',
    copied: 'تم النسخ!',
    dl_btn: 'تحميل .exe الآن (139.5 MB)'
  }
};

let currentLang = 'en';
let slideIdx = 0;
let activeLayer = 'a';

function initHero() {
  const dotsEl = document.getElementById('hero-dots');
  const bgA = document.getElementById('hero-bg-a');
  const bgB = document.getElementById('hero-bg-b');
  const label = document.getElementById('hero-now-showing');

  dotsEl.innerHTML = HERO_SLIDES.map((_, i) => `<button class="hero-dot ${i === 0 ? 'active' : ''}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>`).join('');

  const showSlide = idx => {
    slideIdx = idx % HERO_SLIDES.length;
    const s = HERO_SLIDES[slideIdx];
    const next = activeLayer === 'a' ? bgB : bgA;
    const curr = activeLayer === 'a' ? bgA : bgB;
    next.style.backgroundImage = `url('${s.backdrop}')`;
    next.classList.add('active');
    curr.classList.remove('active');
    activeLayer = activeLayer === 'a' ? 'b' : 'a';
    if (label) label.textContent = s.title;
    dotsEl.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('active', i === slideIdx));
  };

  bgA.style.backgroundImage = `url('${HERO_SLIDES[0].backdrop}')`;
  dotsEl.addEventListener('click', e => {
    const btn = e.target.closest('.hero-dot');
    if (btn) showSlide(Number(btn.dataset.idx));
  });
  setInterval(() => showSlide(slideIdx + 1), 6500);
}

function renderTourTab(tab) {
  const vp = document.getElementById('tour-viewport');
  if (!vp) return;

  if (tab === 'home') {
    vp.innerHTML = `
      <div class="mock-hero" style="background-image:url('https://image.tmdb.org/t/p/w1280/rObL4of4eFA8yWaN9pRFo9aOVNi.jpg')">
        <div class="mock-hero-in">
          <h3>Avengers: Doomsday</h3>
          <p>2026 • Feature Film • Sci-Fi, Action, Adventure</p>
          <div class="mock-btns">
            <span class="mb-w">▶ Play</span>
            <span class="mb-g">ⓘ More Info</span>
          </div>
        </div>
      </div>
      <div>
        <div class="mock-row-title">Streaming Studios</div>
        <div class="mock-studios">
          <div class="ms-tile" style="color:#e50914;">NETFLIX</div>
          <div class="ms-tile">OSN<span style="color:#38bdf8">+</span></div>
          <div class="ms-tile">Disney<span style="color:#60a5fa">+</span></div>
          <div class="ms-tile">SHAHID</div>
          <div class="ms-tile">HBO <span style="color:#c084fc;margin-left:3px;">max</span></div>
          <div class="ms-tile">tv+</div>
        </div>
      </div>
      <div>
        <div class="mock-row-title">Continue Watching</div>
        <div class="mock-grid-4">
          ${SHOWCASE_WIDES.slice(0, 4).map(c => `
            <div class="mock-card">
              <img src="${c.img}" alt="${c.title}" loading="lazy" />
              <div class="mc-cap">${c.title}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (tab === 'catalog') {
    vp.innerHTML = `
      <div>
        <div class="mock-row-title">Top 10 Films on Dule</div>
        <div class="mock-top10-grid">
          ${SHOWCASE_WIDES.slice(0, 3).map((c, i) => `
            <div class="mt10-card">
              <div class="mt10-num">${i + 1}</div>
              <div class="mt10-box"><img src="${c.img}" alt="${c.title}" /></div>
            </div>
          `).join('')}
        </div>
      </div>
      <div>
        <div class="mock-row-title">Series &amp; Trending</div>
        <div class="mock-grid-4">
          ${SHOWCASE_WIDES.slice(4, 8).map(c => `
            <div class="mock-card">
              <img src="${c.img}" alt="${c.title}" />
              <div class="mc-cap">${c.title}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (tab === 'player') {
    vp.innerHTML = `
      <div class="mock-player-wrap" style="background-image:url('https://image.tmdb.org/t/p/w1280/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg')">
        <div class="mp-top">
          <span style="font-weight:800;font-size:0.88rem;">◀ Spider-Man: Brand New Day • 1080p</span>
          <span class="mp-pill">F11 Locked Fullscreen</span>
        </div>
        <div class="mp-cc-card">
          <div style="font-weight:800;margin-bottom:6px;">Subtitles Studio</div>
          <div class="mp-cc-row"><span>Language</span><span class="mp-pill">Arabic / EN</span></div>
          <div class="mp-cc-row"><span>Font Size</span><span>58 px</span></div>
          <div class="mp-cc-row"><span>Bg Opacity</span><span>65%</span></div>
          <div class="mp-cc-row"><span>Delay Sync</span><span>+0.0s</span></div>
        </div>
        <div class="mp-sub-preview">مرحباً بك في مشغّل Dule المدمج</div>
        <div class="mp-bottom">
          <span style="font-size:0.78rem;">▶  00:42:18 / 02:14:00</span>
          <span style="font-size:0.78rem;">🔊 95%  •  CC  •  ⛶ F11</span>
        </div>
      </div>
    `;
  } else {
    vp.innerHTML = `
      <div>
        <div class="mock-row-title">Switch Isolated User Profiles</div>
        <div class="mock-prof-grid">
          <div class="mprof-card">
            <div class="mprof-av" style="background:#3b82f6;">N</div>
            <div style="font-weight:800;">Nasser</div>
            <div style="font-size:0.78rem;color:#9ca3af;margin-top:4px;">18 Watchlist • Arabic CC</div>
          </div>
          <div class="mprof-card">
            <div class="mprof-av" style="background:#ef4444;">G</div>
            <div style="font-weight:800;">Guest</div>
            <div style="font-size:0.78rem;color:#9ca3af;margin-top:4px;">Clean History • EN CC</div>
          </div>
          <div class="mprof-card">
            <div class="mprof-av" style="background:rgba(255,255,255,0.1);">+</div>
            <div style="font-weight:800;">Add Profile</div>
            <div style="font-size:0.78rem;color:#9ca3af;margin-top:4px;">Custom avatar &amp; accent</div>
          </div>
        </div>
      </div>
      <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:16px;font-size:0.84rem;color:#cbd5e1;">
        📂 <strong>Desktop\\Dule Downloads</strong> — Offline files detected automatically for instant single-click playback.
      </div>
    `;
  }
}

function initMarquee() {
  const wEl = document.getElementById('marquee-wides');
  const pEl = document.getElementById('marquee-posters');
  const wideHtml = SHOWCASE_WIDES.map(m => `
    <div class="mcard-wide">
      <img src="${m.img}" alt="${m.title}" loading="lazy" />
      <div class="mcard-wide-meta">
        <span class="mcard-wide-title">${m.title}</span>
        <span class="mcard-badge">${m.meta}</span>
      </div>
    </div>
  `).join('');
  wEl.innerHTML = wideHtml + wideHtml;

  const posterHtml = SHOWCASE_POSTERS.map(p => `
    <div class="mcard-poster">
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <div class="mcard-poster-title">${p.title}</div>
    </div>
  `).join('');
  pEl.innerHTML = posterHtml + posterHtml;
}

function initReveals() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function initInteractions() {
  document.querySelectorAll('.tour-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tour-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTourTab(btn.dataset.tab);
    });
  });

  const langBtn = document.getElementById('lang-toggle');
  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langBtn.textContent = currentLang === 'en' ? 'العربية' : 'English';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });
  });

  const copyBtn = document.getElementById('copy-sha');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('CF3ACB84ABDE5A28AC847679F74C263D4F7E51E4FBE62998BDABD1A4101623E2');
      copyBtn.textContent = I18N[currentLang].copied;
      setTimeout(() => { copyBtn.textContent = I18N[currentLang].copy_sha; }, 1800);
    } catch {}
  });
}

initHero();
renderTourTab('home');
initMarquee();
initReveals();
initInteractions();
