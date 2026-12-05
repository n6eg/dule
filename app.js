const FALLBACK_CINEMA = {
  updated_at: '2026-12-05T09:44:22Z',
  now_playing: [
    {
      id: 1300968,
      title: 'The Hunger Games: Sunrise on the Reaping',
      overview: 'Return to the world of Panem 24 years before Katniss Everdeen volunteers, commencing on the morning of the 50th Hunger Games reaping.',
      release_date: '2026-11-18',
      vote_average: 7.7,
      genres: ['Science Fiction', 'Action', 'Adventure'],
      backdrop: 'https://image.tmdb.org/t/p/w1280/aqFZcr2dxSZ2UwWSo1WC6C0rwDf.jpg',
      backdrop_sm: 'https://image.tmdb.org/t/p/w780/aqFZcr2dxSZ2UwWSo1WC6C0rwDf.jpg',
      poster: 'https://image.tmdb.org/t/p/w500/5ffVOGY3x3Sn3jovzvycJeizpks.jpg'
    },
    {
      id: 969681,
      title: 'Spider-Man: Brand New Day',
      overview: 'Fighting crime full-time as Spider-Man in a world that forgot him sparks a transformation unlike anything Peter Parker has faced.',
      release_date: '2026-07-29',
      vote_average: 8.4,
      genres: ['Action', 'Adventure', 'Sci-Fi'],
      backdrop: 'https://image.tmdb.org/t/p/w1280/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg',
      backdrop_sm: 'https://image.tmdb.org/t/p/w780/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg',
      poster: 'https://image.tmdb.org/t/p/w500/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg'
    }
  ],
  upcoming: [],
  trending: []
};

const I18N = {
  en: {
    nav_cinema: 'In Theaters',
    nav_studio: 'Interactive Studio',
    nav_howto: 'How to Use',
    nav_faq: 'FAQ',
    nav_dl: 'Download .exe',
    hero_title: 'Your personal cinema, built for Windows.',
    hero_desc: 'Explore movies hitting theaters, organize isolated personal watchlists, customize Arabic & English subtitles in real time, and play inside one hardware-accelerated MPV window.',
    cta_dl: 'Download Dule-Setup-1.1.0.exe',
    cta_guide: 'How to Use',
    spec_win: 'Windows 10 / 11 (x64)',
    spec_mpv: 'MPV + F11 Lock',
    apc_search: 'Search any movie or TV series...',
    strip_title: 'Now Playing in Theaters — Click to preview:',
    cin_eyebrow: 'Live Theater Radar',
    cin_title: 'New Cinema Releases',
    feed_now: 'In Theaters Now',
    feed_up: 'Coming Soon',
    feed_box: 'Live Box Office',
    stu_eyebrow: 'Built-In Capabilities',
    stu_title: 'Try the Subtitle Studio right here',
    stu_sub: "Preview how Dule's integrated MPV player renders real-time Arabic & English subtitles inside a single locked window.",
    cc_panel_title: 'Subtitles Live Controls',
    cc_panel_sub: 'Move the sliders to test real-time rendering:',
    cc_lang: 'Preview Language',
    cc_size: 'Font Size',
    cc_bg: 'Box Opacity',
    kb_title: 'Player Shortcuts',
    k_f11: 'Lock Fullscreen',
    k_space: 'Play / Pause',
    k_seek: 'Seek ±5s',
    k_vol: 'Volume',
    how_eyebrow: 'Step-by-Step Walkthrough',
    how_title: 'How to use Dule in 4 steps',
    how_sub: 'Everything is bundled inside one Windows installer — zero extra runtime needed.',
    s1_t: 'Install Dule (.exe)',
    s1_d: 'Download Dule-Setup-1.1.0.exe and run it. If SmartScreen shows, click More info → Run anyway. Launch from your Desktop icon.',
    s2_t: 'Create Your Profile',
    s2_d: 'Click your avatar in the bottom-left sidebar to add isolated profiles, each keeping its own history, favorites, and accent color.',
    s3_t: 'Browse or Load Media',
    s3_d: 'Search any movie or series, open its full detail page, or play offline videos saved inside Desktop\\Dule Downloads.',
    s4_t: 'Customize & Press F11',
    s4_d: 'Tune Arabic/English subtitles live from the CC button and press F11 to lock cinema fullscreen without accidental exits.',
    faq_title: 'Frequently Asked Questions',
    q1_t: 'How does the website stay updated with new cinema movies?',
    q1_d: 'The hero spotlight and cinema cards combine curated Now Playing / Upcoming theatrical data sorted automatically by release date with live Box Office feeds directly on load.',
    q2_t: 'What file is hosted for download?',
    q2_d: 'Only the official Windows 64-bit installer: Dule-Setup-1.1.0.exe (139.5 MB), served directly over HTTPS via GitHub Releases.',
    q3_t: 'What if Windows SmartScreen warns on first launch?',
    q3_d: 'Click More info then Run anyway, or verify the exact SHA-256 checksum listed in the download card below.',
    q4_t: 'Are existing profiles preserved when updating?',
    q4_d: 'Yes. Running the installer updates the application executable while leaving all local profiles, watchlists, and saved files intact.',
    dl_tag: 'Windows x64 Official Release',
    dl_desc: 'Integrated MPV Player • Multi-Profile Isolation • Live Subtitles • Desktop Shortcut',
    copy_sha: 'Copy SHA-256',
    copied: 'Copied!',
    dl_btn: 'Download .exe (139.5 MB)',
    modal_dl: 'Get Dule (.exe) to Organize & Watch'
  },
  ar: {
    nav_cinema: 'في السينما الآن',
    nav_studio: 'معاينة الترجمة',
    nav_howto: 'كيف تستخدمه',
    nav_faq: 'الأسئلة الشائعة',
    nav_dl: 'تحميل .exe',
    hero_title: 'سينماك الشخصية على ويندوز، بتصميم متطور.',
    hero_desc: 'تحديث تلقائي لأحدث أفلام السينما، تعدد البروفايلات المستقلة، تخصيص الترجمة مباشرة أثناء العرض، ومشغّل MPV مدمج داخل نافذة واحدة عبر ملف تثبيت واحد.',
    cta_dl: 'تحميل Dule-Setup-1.1.0.exe',
    cta_guide: 'طريقة الاستخدام',
    spec_win: 'ويندوز 10 / 11 (x64)',
    spec_mpv: 'مشغّل MPV + قفل F11',
    apc_search: 'ابحث عن أي فيلم أو مسلسل...',
    strip_title: 'يعرض الآن في السينما — اضغط للمعاينة:',
    cin_eyebrow: 'رادار السينما المباشر',
    cin_title: 'أحدث أفلام السينما والقادمة',
    feed_now: 'في السينما الآن',
    feed_up: 'قريباً',
    feed_box: 'شباك التذاكر المباشر',
    stu_eyebrow: 'تجربة المشغّل',
    stu_title: 'جرّب استوديو الترجمة مباشرة هنا',
    stu_sub: 'حرّك المؤشرات لمعاينة كيف يعرض مشغّل MPV الترجمة العربية والإنجليزية لحظياً.',
    cc_panel_title: 'التحكم المباشر بالترجمة',
    cc_panel_sub: 'جرّب تغيير الحجم والشفافية مباشرة:',
    cc_lang: 'لغة المعاينة',
    cc_size: 'حجم الخط',
    cc_bg: 'شفافية الخلفية',
    kb_title: 'اختصارات المشغّل',
    k_f11: 'قفل ملء الشاشة',
    k_space: 'تشغيل / إيقاف',
    k_seek: 'تقديم / ترجيع 5ث',
    k_vol: 'مستوى الصوت',
    how_eyebrow: 'دليل الاستخدام',
    how_title: 'كيف تبدأ استخدام Dule في 4 خطوات',
    how_sub: 'كل شيء مدمج داخل ملف التثبيت — لا تحتاج أي برامج إضافية.',
    s1_t: '1. تثبيت Dule (.exe)',
    s1_d: 'حمّل ملف Dule-Setup-1.1.0.exe وشغّله، وإذا ظهر SmartScreen اختر More info ثم Run anyway، ثم افتحه من سطح المكتب.',
    s2_t: '2. أنشئ بروفايلك',
    s2_d: 'اضغط على أيقونة البروفايل أسفل القائمة الجانبية لإنشاء حسابات منفصلة ولكل شخص سجل وقوائم مستقلة.',
    s3_t: '3. تصفح أو شغّل ملفاتك',
    s3_d: 'ابحث عن أي فيلم أو مسلسل، أو شغّل ملفاتك المحفوظة تلقائياً من مجلد Desktop\\Dule Downloads.',
    s4_t: '4. عدّل الترجمة وقفل F11',
    s4_d: 'عدّل حجم وموقع الترجمة لحظياً من زر CC، واضغط F11 لقفل ملء الشاشة حتى إغلاقه يدوياً.',
    faq_title: 'الأسئلة الشائعة',
    q1_t: 'كيف يتحدث الموقع تلقائياً على أفلام السينما؟',
    q1_d: 'يرتب الموقع الأفلام التي تنزل في السينما تلقائياً حسب أقرب تاريخ عرض حالي مع جلب قائمة Live Box Office مباشرة عند الفتح.',
    q2_t: 'ما الملف الموجود للتحميل في الموقع؟',
    q2_d: 'فقط ملف التثبيت الرسمي لويندوز 64-bit وهو Dule-Setup-1.1.0.exe بحجم 139.5 MB عبر GitHub Releases.',
    q3_t: 'ماذا أفعل عند ظهور تحذير Windows SmartScreen؟',
    q3_d: 'اضغط More info ثم Run anyway، ويمكنك مطابقة بصمة SHA-256 الموضحة أسفل الموقع.',
    q4_t: 'هل يحذف التحديث البروفايلات أو السجل؟',
    q4_d: 'لا، التثبيت يحدّث التطبيق فقط ويبقي على جميع بروفايلاتك وقوائمك وملفاتك كما هي.',
    dl_tag: 'الإصدار الرسمي لويندوز x64',
    dl_desc: 'مشغّل MPV مدمج • بروفايلات مستقلة • استوديو ترجمة مباشر • اختصار سطح المكتب',
    copy_sha: 'نسخ SHA-256',
    copied: 'تم النسخ!',
    dl_btn: 'تحميل .exe (139.5 MB)',
    modal_dl: 'حمّل Dule (.exe) الآن'
  }
};

let cinemaData = FALLBACK_CINEMA;
let boxOfficeList = [];
let currentFeed = 'now_playing';
let currentSpotlight = 0;
let activeBg = 'a';
let lang = 'en';
let autoTimer = null;

function sortByClosestRelease(list) {
  const todayMs = Date.now();
  return [...list].sort((a, b) => {
    const da = Date.parse(a.release_date || '1970-01-01');
    const db = Date.parse(b.release_date || '1970-01-01');
    const diffA = Math.abs(todayMs - da);
    const diffB = Math.abs(todayMs - db);
    return diffA - diffB;
  });
}

function setSpotlight(index) {
  const list = cinemaData.now_playing.length ? cinemaData.now_playing : FALLBACK_CINEMA.now_playing;
  currentSpotlight = ((index % list.length) + list.length) % list.length;
  const m = list[currentSpotlight];
  if (!m) return;

  const bgA = document.getElementById('hero-bg-a');
  const bgB = document.getElementById('hero-bg-b');
  const next = activeBg === 'a' ? bgB : bgA;
  const curr = activeBg === 'a' ? bgA : bgB;
  next.style.backgroundImage = `url('${m.backdrop}')`;
  next.classList.add('active');
  curr.classList.remove('active');
  activeBg = activeBg === 'a' ? 'b' : 'a';

  const badge = document.getElementById('spotlight-badge');
  if (badge) {
    const prefix = lang === 'ar' ? 'في السينما الآن' : 'In Theaters Now';
    badge.textContent = `${prefix} • ${m.title} (${(m.release_date || '').slice(0, 4)})`;
  }

  const apcHero = document.getElementById('apc-hero');
  const apcTitle = document.getElementById('apc-title');
  const apcMeta = document.getElementById('apc-meta');
  const apcGenres = document.getElementById('apc-genres');
  const studioBg = document.getElementById('studio-player-bg');
  const studioTitle = document.getElementById('sp-movie-title');

  if (apcHero) apcHero.style.backgroundImage = `url('${m.backdrop}')`;
  if (apcTitle) apcTitle.textContent = m.title;
  if (apcMeta) apcMeta.textContent = `★ ${m.vote_average || 'N/A'}  •  ${m.release_date || '2026'}  •  Cinema Feature`;
  if (apcGenres) apcGenres.innerHTML = (m.genres || []).map(g => `<span>${g}</span>`).join('');
  if (studioBg) studioBg.style.backgroundImage = `url('${m.backdrop}')`;
  if (studioTitle) studioTitle.textContent = `${m.title} • 1080p`;

  document.querySelectorAll('.strip-tile').forEach((el, idx) => {
    el.classList.toggle('active', idx === currentSpotlight);
  });
}

function renderTheaterStrip() {
  const strip = document.getElementById('theater-strip');
  const syncEl = document.getElementById('cinema-sync-time');
  const list = cinemaData.now_playing || [];
  if (syncEl && cinemaData.updated_at) {
    syncEl.textContent = `Synced: ${cinemaData.updated_at.slice(0, 10)}`;
  }
  strip.innerHTML = list.slice(0, 10).map((m, idx) => `
    <button class="strip-tile ${idx === currentSpotlight ? 'active' : ''}" data-idx="${idx}" type="button">
      <img src="${m.backdrop_sm || m.backdrop}" alt="${m.title}" loading="lazy" />
      <div class="strip-tile-cap">${m.title}</div>
    </button>
  `).join('');

  strip.querySelectorAll('.strip-tile').forEach(btn => {
    btn.addEventListener('click', () => {
      setSpotlight(Number(btn.dataset.idx));
      restartAutoSlide();
    });
  });
}

function renderCinemaGrid(feed) {
  currentFeed = feed;
  const grid = document.getElementById('cinema-grid');
  let list = [];
  if (feed === 'box_office') {
    list = boxOfficeList.length ? boxOfficeList : cinemaData.trending;
  } else {
    list = cinemaData[feed] || cinemaData.now_playing;
  }

  grid.innerHTML = list.slice(0, 12).map((m, idx) => `
    <article class="poster-card" data-feed="${feed}" data-idx="${idx}">
      <div class="pc-img-wrap">
        <img src="${m.poster}" alt="${m.title}" loading="lazy" />
        ${m.vote_average ? `<span class="pc-score">★ ${m.vote_average}</span>` : ''}
        ${m.release_date ? `<span class="pc-date">${m.release_date.slice(0, 7)}</span>` : ''}
      </div>
      <div class="pc-title">${m.title}</div>
    </article>
  `).join('');

  grid.querySelectorAll('.poster-card').forEach(card => {
    card.addEventListener('click', () => openMovieModal(list[Number(card.dataset.idx)]));
  });
}

function openMovieModal(m) {
  if (!m) return;
  const modal = document.getElementById('movie-modal');
  document.getElementById('modal-banner').style.backgroundImage = `url('${m.backdrop || m.poster}')`;
  document.getElementById('modal-genres').innerHTML = (m.genres || []).map(g => `<span>${g}</span>`).join('');
  document.getElementById('modal-title').textContent = m.title;
  document.getElementById('modal-meta').textContent = `Release: ${m.release_date || 'N/A'}  •  Rating: ★ ${m.vote_average || 'N/A'}`;
  document.getElementById('modal-overview').textContent = m.overview || 'View full details, cast, and play inside Dule Desktop for Windows.';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function restartAutoSlide() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => setSpotlight(currentSpotlight + 1), 6500);
}

async function loadLiveCinema() {
  try {
    const res = await fetch(`cinema-data.json?t=${Math.floor(Date.now() / 3600000)}`);
    if (res.ok) {
      const json = await res.json();
      if (json.now_playing?.length) {
        json.now_playing = sortByClosestRelease(json.now_playing);
        cinemaData = json;
      }
    }
  } catch {}

  renderTheaterStrip();
  setSpotlight(0);
  renderCinemaGrid('now_playing');
  restartAutoSlide();

  // Also fetch Apple Movies live public feed (no API key required)
  try {
    const r = await fetch('https://itunes.apple.com/us/rss/topmovies/limit=12/json');
    if (r.ok) {
      const data = await r.json();
      const entries = data?.feed?.entry || [];
      boxOfficeList = entries.map((e, i) => {
        const imgs = e['im:image'] || [];
        const bigImg = (imgs[imgs.length - 1]?.label || '').replace(/170x170|100x100/g, '600x900');
        return {
          id: `apple-${i}`,
          title: e['im:name']?.label || 'Movie',
          overview: e.summary?.label || '',
          release_date: (e['im:releaseDate']?.label || '').slice(0, 10),
          vote_average: '',
          genres: [e.category?.attributes?.label || 'Cinema'],
          backdrop: bigImg,
          poster: bigImg
        };
      });
      if (currentFeed === 'box_office') renderCinemaGrid('box_office');
    }
  } catch {}
}

function initUI() {
  document.querySelectorAll('.seg-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCinemaGrid(btn.dataset.feed);
    });
  });

  const modal = document.getElementById('movie-modal');
  document.getElementById('modal-close').addEventListener('click', () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
  modal.addEventListener('click', e => {
    if (e.target === modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });

  // Live Interactive Subtitle Studio
  const subText = document.getElementById('sp-sub-text');
  const sizeRange = document.getElementById('cc-size-range');
  const sizeVal = document.getElementById('cc-size-val');
  const bgRange = document.getElementById('cc-bg-range');
  const bgVal = document.getElementById('cc-bg-val');
  const ccLang = document.getElementById('cc-lang-select');

  sizeRange.addEventListener('input', () => {
    subText.style.fontSize = `${sizeRange.value}px`;
    sizeVal.textContent = `${sizeRange.value}px`;
  });
  bgRange.addEventListener('input', () => {
    subText.style.backgroundColor = `rgba(0, 0, 0, ${Number(bgRange.value) / 100})`;
    bgVal.textContent = `${bgRange.value}%`;
  });
  ccLang.addEventListener('change', () => {
    subText.textContent = ccLang.value === 'ar'
      ? 'لو سمحتم، هلا قمتم بتعليق من فضلكم؟'
      : 'Excuse me, could you pause for a moment?';
  });

  // Site Language Switch
  const langBtn = document.getElementById('lang-toggle');
  langBtn.addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    langBtn.textContent = lang === 'en' ? 'العربية' : 'English';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (I18N[lang][k]) el.textContent = I18N[lang][k];
    });
    setSpotlight(currentSpotlight);
  });

  const copyBtn = document.getElementById('copy-sha');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('CF3ACB84ABDE5A28AC847679F74C263D4F7E51E4FBE62998BDABD1A4101623E2');
      copyBtn.textContent = I18N[lang].copied;
      setTimeout(() => { copyBtn.textContent = I18N[lang].copy_sha; }, 1800);
    } catch {}
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

initUI();
loadLiveCinema();
