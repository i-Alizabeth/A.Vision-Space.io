(() => {
  const languagePacks = {
    zh: {
      eyebrow: 'PERSONAL WEBSITE · EST. 2026',
      description: '欢迎来到我的数字空间。这里收纳正在进行的项目、值得收藏的工具、视觉灵感与一些个人想法。',
      explore: '探索'
    },
    en: {
      eyebrow: 'PERSONAL WEBSITE · EST. 2026',
      description: 'Welcome to my digital space — a home for projects in progress, useful tools, visual inspiration and personal thoughts.',
      explore: 'Explore'
    },
    ja: {
      eyebrow: 'PERSONAL WEBSITE · EST. 2026',
      description: '私のデジタル空間へようこそ。制作中のプロジェクト、便利なツール、ビジュアルのインスピレーションや日々の考えをまとめています。',
      explore: '探索する'
    }
  };

  const languageButtons = [...document.querySelectorAll('[data-lang]')];  const applyLanguage = (language) => {
    const pack = languagePacks[language] || languagePacks.zh;
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (pack[key]) element.textContent = pack[key];
    });
    languageButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    try { localStorage.setItem('avision-language', language); } catch (_) { /* Private browsing may block storage. */ }
  };

  let savedLanguage = 'zh';
  try { savedLanguage = localStorage.getItem('avision-language') || 'zh'; } catch (_) { /* Use Chinese by default. */ }
  applyLanguage(savedLanguage);
  languageButtons.forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
})();
