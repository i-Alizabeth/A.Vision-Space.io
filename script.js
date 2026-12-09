(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Three visual modes: fresh, light, dark. The icon button cycles them.
  const themeToggle = $('#themeToggle');
  const themeIcon = $('#themeIcon');
  const themeSelect = $('#themeSelect');
  const savedTheme = localStorage.getItem('mds-theme') || 'dark';
  document.documentElement.dataset.theme = savedTheme;
  themeSelect.value = savedTheme;
  const updateThemeIcon = () => {
    const mode = document.documentElement.dataset.theme;
    themeIcon.textContent = mode === 'light' ? '☾' : mode === 'fresh' ? '❋' : '☼';
    themeSelect.value = mode;
  };
  const setTheme = mode => { document.documentElement.dataset.theme = mode; localStorage.setItem('mds-theme', mode); updateThemeIcon(); };
  updateThemeIcon();
  themeSelect.addEventListener('change', () => setTheme(themeSelect.value));
  themeToggle.addEventListener('click', () => {
    const modes = ['fresh', 'light', 'dark'];
    setTheme(modes[(modes.indexOf(document.documentElement.dataset.theme) + 1) % modes.length]);
  });

  // Language packs. Chinese, English and Japanese are available; preference is local.
  const translations = {
    zh: {navHome:'首页',navProjects:'项目',navTools:'工具箱',navGallery:'多媒体',navMusic:'音乐',navAbout:'关于',heroLead:'欢迎来到我的数字空间。这里收纳正在进行的项目、值得收藏的工具、视觉灵感与一些个人想法。',heroButton:'探索我的项目 <span>↗</span>',aboutButton:'认识我 <span>→</span>',projectsTitle:'项目<span class="heading-accent">展示</span>',toolsTitle:'实用<span class="heading-accent">工具箱</span>',galleryTitle:'图片与<span class="heading-accent">影像</span>',musicTitle:'音乐<span class="heading-accent">角落</span>',searchPlaceholder:'搜索工具或分类…',filterAll:'全部',filterDev:'开发',filterDesign:'设计',filterLearn:'学习',emptyTools:'没有找到匹配的工具，试试其他关键词。',noTrack:'还没有添加音乐',addMusicHint:'把音频文件放进你的音乐文件夹',playlistEmpty:'♫　播放列表为空 — 添加音乐后即可播放',footerDesc:'Designed as a space to think, create and be.',projectsIntro:'Digital works in progress, under development or already completed. This space grows with every new project.',projectOne:'Intelligent Model Router',projectOneDesc:'Selects a suitable AI model based on task type, capability, response quality and cost.',projectTwo:'Personal Productivity Toolkit',projectTwoDesc:'A clear, convenient home for everyday tools and workflows.',projectThree:'Digital Creative Lab',projectThreeDesc:'Experiments with interfaces, interaction, visual expression and emerging technology.',toolsIntro:'Useful services and sources of inspiration. Select a card to open its website.',galleryIntro:'Collecting visuals and moments. The first edition uses original abstract placeholders.',musicIntro:'A little background sound for focused thinking. The player is ready for your music.',aboutTitle:'Hello, I’m<br><span>Alizabeth Cristina.</span> 🏳️‍⚧',aboutIntro:'AI model routing developer. Opposed to domestic violence, discrimination and gender-based hostility.'},
    en: {navHome:'Home',navProjects:'Projects',navTools:'Toolbox',navGallery:'Gallery',navMusic:'Music',navAbout:'About',heroLead:'Welcome to my digital space — a home for works in progress, useful tools, visual inspiration and personal thoughts.',heroButton:'Explore projects <span>↗</span>',aboutButton:'About me <span>→</span>',projectsTitle:'Selected <span class="heading-accent">projects</span>',toolsTitle:'Useful <span class="heading-accent">toolbox</span>',galleryTitle:'Images &amp; <span class="heading-accent">motion</span>',musicTitle:'Music <span class="heading-accent">corner</span>',searchPlaceholder:'Search tools or categories…',filterAll:'All',filterDev:'Development',filterDesign:'Design',filterLearn:'Learning',emptyTools:'No matching tools. Try another keyword.',noTrack:'No music added yet',addMusicHint:'Add audio files to your music folder',playlistEmpty:'♫　Playlist is empty — add music to start listening',footerDesc:'Designed as a space to think, create and be.',projectsIntro:'Digital works in progress, under development or already completed. This space grows with every new project.',projectOne:'Intelligent Model Router',projectOneDesc:'Selects a suitable AI model based on task type, capability, response quality and cost.',projectTwo:'Personal Productivity Toolkit',projectTwoDesc:'A clear, convenient home for everyday tools and workflows.',projectThree:'Digital Creative Lab',projectThreeDesc:'Experiments with interfaces, interaction, visual expression and emerging technology.',toolsIntro:'Useful services and sources of inspiration. Select a card to open its website.',galleryIntro:'Collecting visuals and moments. The first edition uses original abstract placeholders.',musicIntro:'A little background sound for focused thinking. The player is ready for your music.',aboutTitle:'Hello, I’m<br><span>Alizabeth Cristina.</span> 🏳️‍⚧',aboutIntro:'AI model routing developer. Opposed to domestic violence, discrimination and gender-based hostility.'},
    ja: {navHome:'ホーム',navProjects:'プロジェクト',navTools:'ツール',navGallery:'ギャラリー',navMusic:'音楽',navAbout:'プロフィール',heroLead:'私のデジタル空間へようこそ。制作中のプロジェクト、便利なツール、ビジュアルのインスピレーションや日々の考えをまとめています。',heroButton:'プロジェクトを見る <span>↗</span>',aboutButton:'プロフィール <span>→</span>',projectsTitle:'注目の<span class="heading-accent">プロジェクト</span>',toolsTitle:'便利な<span class="heading-accent">ツール</span>',galleryTitle:'画像と<span class="heading-accent">映像</span>',musicTitle:'ミュージック<span class="heading-accent">コーナー</span>',searchPlaceholder:'ツールやカテゴリを検索…',filterAll:'すべて',filterDev:'開発',filterDesign:'デザイン',filterLearn:'学習',emptyTools:'一致するツールがありません。別のキーワードをお試しください。',noTrack:'音楽はまだ追加されていません',addMusicHint:'音声ファイルを music フォルダに追加してください',playlistEmpty:'♫　プレイリストは空です — 音楽を追加してください',footerDesc:'考え、創造し、自分らしくあるための場所。',projectsIntro:'制作中、開発中、または完成したデジタル作品を紹介します。新しいプロジェクトとともに更新します。',projectOne:'AIモデルルーティングシステム',projectOneDesc:'タスクの種類、モデル性能、応答品質、コストに基づいて適切なAIモデルを選択します。',projectTwo:'個人向け効率化ツール',projectTwoDesc:'よく使うツールやワークフローを、わかりやすく使いやすい場所にまとめます。',projectThree:'デジタルクリエイティブラボ',projectThreeDesc:'UI、インタラクション、ビジュアル表現、新技術に関する実験です。',toolsIntro:'よく使うサービスとインスピレーション。カードを選ぶとウェブサイトが開きます。',galleryIntro:'ビジュアルや瞬間を記録します。初版ではオリジナルの抽象ビジュアルを使用しています。',musicIntro:'思考に寄り添う小さなBGM。音楽を追加してご利用ください。',aboutTitle:'こんにちは、私は<br><span>Alizabeth Cristina.</span> 🏳️‍⚧',aboutIntro:'AIモデルルーティングの開発者です。家庭内暴力、あらゆる差別やジェンダー間の敵対に反対します。'}
  };
  const languageSelect = $('#languageSelect');
  const applyLanguage = lang => {
    const pack = translations[lang] || translations.zh;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'ja' ? 'ja' : 'en';
    $$('[data-i18n]').forEach(el => { const key = el.dataset.i18n; if (pack[key]) el.innerHTML = pack[key]; });
    $$('[data-i18n-placeholder]').forEach(el => { const key = el.dataset.i18nPlaceholder; if (pack[key]) el.placeholder = pack[key]; });
    localStorage.setItem('mds-language', lang);
  };
  languageSelect.value = localStorage.getItem('mds-language') || 'zh';
  applyLanguage(languageSelect.value);
  languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
  menuToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
  });
  $$('#mobileNav a').forEach(link => link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));

  // Tool search and category filters.
  let activeFilter = 'all';
  const searchInput = $('#toolSearch');
  const toolCards = $$('.tool-card');
  const renderTools = () => {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;
    toolCards.forEach(card => {
      const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
      const haystack = (card.dataset.search + ' ' + card.innerText).toLowerCase();
      const matchesSearch = !query || haystack.includes(query);
      card.hidden = !(matchesCategory && matchesSearch);
      if (!card.hidden) visible++;
    });
    $('#toolEmpty').hidden = visible !== 0;
  };
  searchInput.addEventListener('input', renderTools);
  $$('#toolFilters button').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    $$('#toolFilters button').forEach(item => item.classList.toggle('selected', item === button));
    renderTools();
  }));

  // Gallery detail overlay.
  const lightbox = $('#lightbox');
  $$('.gallery-item').forEach(item => item.addEventListener('click', () => {
    $('#lightboxTitle').textContent = item.dataset.title;
    $('#lightboxDesc').textContent = item.dataset.desc;
    const art = item.querySelector('.gallery-art');
    $('#lightboxArt').className = 'lightbox-art ' + [...item.classList].filter(c => c.startsWith('gallery-') && c !== 'gallery-item').join(' ');
    $('#lightboxArt').innerHTML = art.innerHTML;
    lightbox.hidden = false;
  }));
  const closeLightbox = () => { lightbox.hidden = true; };
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

  // Audio player. Add tracks to the playlist array below when ready.
  const playlist = [
    // Example:
    // { title: 'Track title', artist: 'Artist', src: 'assets/music/track-name.mp3' },
  ];
  const audio = $('#audioPlayer');
  const playButton = $('#playToggle');
  const progress = $('#progress');
  let currentIndex = 0;
  const formatTime = seconds => {
    if (!Number.isFinite(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };
  const setMessage = text => { $('#playerMessage').textContent = text; };
  const renderPlaylist = () => {
    const container = $('#playlist');
    if (!playlist.length) {
      container.innerHTML = '<div class="playlist-empty">♫　播放列表为空 — 添加音乐后即可播放</div>';
      $('#trackTitle').textContent = '还没有添加音乐';
      $('#trackArtist').textContent = '把音频文件放进你的音乐文件夹';
      setMessage('尚未添加曲目');
      playButton.textContent = '▶';
      return;
    }
    container.innerHTML = playlist.map((track, index) =>
      `<div class="track-row ${index === currentIndex ? 'current' : ''}" data-index="${index}"><span class="track-number">${String(index + 1).padStart(2, '0')}</span><span class="track-name">${escapeHtml(track.title)}</span><span class="track-artist">${escapeHtml(track.artist || 'Unknown artist')}</span></div>`
    ).join('');
    $$('.track-row', container).forEach(row => row.addEventListener('click', () => loadTrack(Number(row.dataset.index), true)));
  };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const loadTrack = (index, autoplay = false) => {
    if (!playlist.length) return;
    currentIndex = (index + playlist.length) % playlist.length;
    const track = playlist[currentIndex];
    audio.src = track.src;
    $('#trackTitle').textContent = track.title;
    $('#trackArtist').textContent = track.artist || 'Unknown artist';
    renderPlaylist();
    setMessage('已载入曲目');
    if (autoplay) audio.play().catch(() => setMessage('无法播放，请检查音频文件路径'));
  };
  playButton.addEventListener('click', () => {
    if (!playlist.length) { setMessage('请先在 script.js 添加音乐'); return; }
    if (audio.paused) audio.play().catch(() => setMessage('无法播放，请检查音频文件路径'));
    else audio.pause();
  });
  $('#prevTrack').addEventListener('click', () => playlist.length && loadTrack(currentIndex - 1, true));
  $('#nextTrack').addEventListener('click', () => playlist.length && loadTrack(currentIndex + 1, true));
  audio.addEventListener('play', () => { playButton.textContent = 'Ⅱ'; $('.sound-bars').classList.add('playing'); setMessage('正在播放'); });
  audio.addEventListener('pause', () => { playButton.textContent = '▶'; $('.sound-bars').classList.remove('playing'); if (audio.currentTime) setMessage('已暂停'); });
  audio.addEventListener('timeupdate', () => {
    $('#currentTime').textContent = formatTime(audio.currentTime);
    $('#duration').textContent = formatTime(audio.duration);
    if (Number.isFinite(audio.duration) && audio.duration > 0) progress.value = (audio.currentTime / audio.duration) * 100;
  });
  progress.addEventListener('input', () => { if (Number.isFinite(audio.duration)) audio.currentTime = (progress.value / 100) * audio.duration; });
  audio.addEventListener('ended', () => playlist.length && loadTrack(currentIndex + 1, true));
  audio.addEventListener('error', () => setMessage('音频载入失败：请检查文件名和路径'));
  renderPlaylist();

  // Pixel particle trail on pointer devices. Particles fade and disappear quickly.
  const trailCanvas = $('#pixelTrail');
  if (trailCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = trailCanvas.getContext('2d');
    let particles = [];
    const resizeTrail = () => { const dpr = Math.min(window.devicePixelRatio || 1, 2); trailCanvas.width = innerWidth * dpr; trailCanvas.height = innerHeight * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
    resizeTrail(); window.addEventListener('resize', resizeTrail);
    window.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const count = 3;
      for (let i=0;i<count;i++) particles.push({x:event.clientX+(Math.random()-.5)*9,y:event.clientY+(Math.random()-.5)*9,vx:(Math.random()-.5)*1.1,vy:(Math.random()-.5)*1.1-0.25,size:2+Math.random()*3,life:1});
      if (particles.length > 180) particles.splice(0, particles.length-180);
    }, {passive:true});
    const drawTrail = () => {
      ctx.clearRect(0,0,innerWidth,innerHeight);
      particles = particles.filter(p => p.life > .035);
      for (const p of particles) { p.x+=p.vx; p.y+=p.vy; p.life*=.91; ctx.globalAlpha=p.life*.75; ctx.fillStyle = document.documentElement.dataset.theme === 'fresh' ? '#268b78' : document.documentElement.dataset.theme === 'light' ? '#7359cf' : '#b8a4ff'; ctx.fillRect(Math.round(p.x),Math.round(p.y),p.size,p.size); }
      ctx.globalAlpha=1; requestAnimationFrame(drawTrail);
    };
    drawTrail();
  }

  // Current year and active section navigation.
  $('#year').textContent = new Date().getFullYear();
  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
      }
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
  }
})();