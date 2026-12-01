const GITHUB_USER = 'marceloxf';
const CONTACT_EMAIL = 'marcelo@marceloxf.dev';
const THEME_STORAGE_KEY = 'marceloxf-theme';
const LANG_STORAGE_KEY = 'marceloxf-lang';

const TRANSLATIONS = {
  en: {
    htmlLang: 'en',
    metaDescription:
      'Marcelo Ferreira (marceloxf) — Software Development Student in Portugal. Turning everyday problems into useful software.',
    langBtn: 'PT',
    langAria: 'Mudar idioma para Português (Portugal)',
    themeLight: 'LIGHT',
    themeDark: 'DARK',
    themeAria: 'Toggle color theme',
    cmdOpenAria: 'Open command menu',
    copyIdle: 'COPY',
    copyDone: 'COPIED',
    githubLive: 'GITHUB LIVE',
    reposLive: (count) => `${count} REPOS LIVE`,
    repoFallbackDesc: 'Repository on GitHub.',
    cmdPlaceholder: 'Type a command, section, or project...',
    cmdEmpty: 'No matching commands.',
    cmdTags: {
      project: 'Project',
      action: 'Action',
      link: 'Link',
      section: 'Section'
    },
    cmdLabels: {
      toggleTheme: 'Toggle Theme (Dark / Light)',
      toggleLang: 'Switch Language (EN / PT)',
      copyEmail: `Copy Email (${CONTACT_EMAIL})`,
      openGithub: 'Open GitHub Profile (marceloxf)',
      openSteam: 'Open Steam Profile (marceloxf)',
      jumpAbout: 'Jump to About',
      jumpWork: 'Jump to Work',
      jumpNow: 'Jump to Now',
      jumpSetup: 'Jump to Setup',
      jumpContact: 'Jump to Contact'
    },
    text: {
      'hero.lead':
        'Software Development Student based in Portugal. Turning everyday problems into useful software.',
      'about.label': '01 / ABOUT',
      'about.body':
        'Software development student at the Polytechnic University of Setúbal. I learn best by building tools I actually use — from native Windows utilities and Smart TV automation to cross-platform mobile apps.',
      'work.label': '02 / WORK',
      'now.label': '03 / NOW',
      'now.item3':
        'Self-hosting personal web projects and learning low-level Windows & networking APIs.',
      'setup.label': '04 / SETUP',
      'setup.memory': 'MEMORY',
      'setup.desk': 'DESK',
      'setup.couch': 'COUCH',
      'setup.peripherals': 'PERIPHERALS',
      'setup.mobile': 'MOBILE',
      'setup.preview': 'PREVIEW',
      'contact.label': '05 / CONTACT',
      'footer.hint': 'Press CTRL+K for commands',
      'cmd.navigate': '↑↓ navigate',
      'cmd.select': '↵ select',
      'cmd.close': 'esc close'
    },
    html: {
      'now.item1':
        'Maintaining <a class="inline-link" href="https://github.com/marceloxf/CouchSwitch" target="_blank" rel="noopener noreferrer">CouchSwitch</a> and planning multi-monitor &amp; WebOS/Tizen support.',
      'now.item2':
        'Working with my classmates on <a class="inline-link" href="https://github.com/marceloxf/Limbus-Company-Wiki" target="_blank" rel="noopener noreferrer">Limbus-Company-Wiki</a> for our Mobile Application Programming (PAM) course at the Polytechnic University of Setúbal.'
    },
    projectDescriptions: {
      couchswitch:
        'Turn a Windows PC into a 1-click living room console for any TV with Virtual HDMI-CEC, exclusive Win32 display switching, CoreAudio routing, and hardware-aware game optimization.',
      'limbus-company-wiki':
        'Mobile companion app for Limbus Company: Identity & E.G.O catalog, teambuilder with shake-to-randomize, and maintenance alerts. Academic coursework for Mobile Application Programming (CTeSP-TPSI).'
    }
  },
  pt: {
    htmlLang: 'pt-PT',
    metaDescription:
      'Marcelo Ferreira (marceloxf) — Estudante de Desenvolvimento de Software em Portugal. A transformar problemas do dia a dia em software útil.',
    langBtn: 'EN',
    langAria: 'Switch language to English',
    themeLight: 'CLARO',
    themeDark: 'ESCURO',
    themeAria: 'Alternar tema de cores',
    cmdOpenAria: 'Abrir menu de comandos',
    copyIdle: 'COPIAR',
    copyDone: 'COPIADO',
    githubLive: 'GITHUB AO VIVO',
    reposLive: (count) => `${count} REPOS ATIVOS`,
    repoFallbackDesc: 'Repositório no GitHub.',
    cmdPlaceholder: 'Escreve um comando, secção ou projeto...',
    cmdEmpty: 'Nenhum comando encontrado.',
    cmdTags: {
      project: 'Projeto',
      action: 'Ação',
      link: 'Link',
      section: 'Secção'
    },
    cmdLabels: {
      toggleTheme: 'Alternar Tema (Escuro / Claro)',
      toggleLang: 'Mudar Idioma (EN / PT)',
      copyEmail: `Copiar Email (${CONTACT_EMAIL})`,
      openGithub: 'Abrir Perfil GitHub (marceloxf)',
      openSteam: 'Abrir Perfil Steam (marceloxf)',
      jumpAbout: 'Ir para Sobre',
      jumpWork: 'Ir para Projetos',
      jumpNow: 'Ir para Agora',
      jumpSetup: 'Ir para Setup',
      jumpContact: 'Ir para Contacto'
    },
    text: {
      'hero.lead':
        'Estudante de Desenvolvimento de Software em Portugal. A transformar problemas do dia a dia em software útil.',
      'about.label': '01 / SOBRE',
      'about.body':
        'Estudante de desenvolvimento de software no Instituto Politécnico de Setúbal. Aprendo melhor a criar ferramentas que uso no dia a dia — desde utilitários nativos para Windows e automação de Smart TVs até aplicações móveis multiplataforma.',
      'work.label': '02 / PROJETOS',
      'now.label': '03 / AGORA',
      'now.item3':
        'A alojar projetos web pessoais em servidor próprio e a explorar APIs de baixo nível do Windows e redes.',
      'setup.label': '04 / SETUP',
      'setup.memory': 'MEMÓRIA',
      'setup.desk': 'SECRETÁRIA',
      'setup.couch': 'SALA',
      'setup.peripherals': 'PERIFÉRICOS',
      'setup.mobile': 'TELEMÓVEL',
      'setup.preview': 'VER',
      'contact.label': '05 / CONTACTO',
      'footer.hint': 'Prime CTRL+K para comandos',
      'cmd.navigate': '↑↓ navegar',
      'cmd.select': '↵ selecionar',
      'cmd.close': 'esc fechar'
    },
    html: {
      'now.item1':
        'A manter o <a class="inline-link" href="https://github.com/marceloxf/CouchSwitch" target="_blank" rel="noopener noreferrer">CouchSwitch</a> e a planear suporte para múltiplos monitores e WebOS/Tizen.',
      'now.item2':
        'A trabalhar com os meus colegas no <a class="inline-link" href="https://github.com/marceloxf/Limbus-Company-Wiki" target="_blank" rel="noopener noreferrer">Limbus-Company-Wiki</a> para a unidade curricular de Programação de Aplicações Móveis (PAM) no Instituto Politécnico de Setúbal.'
    },
    projectDescriptions: {
      couchswitch:
        'Transforma um PC Windows numa consola de sala com 1 clique para qualquer TV, com HDMI-CEC virtual, troca exclusiva de ecrã Win32, encaminhamento CoreAudio e otimização de jogos adaptada ao hardware.',
      'limbus-company-wiki':
        'App móvel de suporte para Limbus Company: catálogo de Identities e E.G.O, teambuilder com shake-to-randomize e alertas de manutenção. Projeto académico de Programação de Aplicações Móveis (CTeSP-TPSI).'
    }
  }
};

const FALLBACK_PROJECTS = [
  {
    name: 'CouchSwitch',
    description: TRANSLATIONS.en.projectDescriptions.couchswitch,
    language: 'C#',
    html_url: `https://github.com/${GITHUB_USER}/CouchSwitch`,
    stargazers_count: 0,
    updated_at: '2026-11-28T17:00:00Z'
  },
  {
    name: 'Limbus-Company-Wiki',
    description: TRANSLATIONS.en.projectDescriptions['limbus-company-wiki'],
    language: 'TypeScript',
    html_url: `https://github.com/${GITHUB_USER}/Limbus-Company-Wiki`,
    stargazers_count: 0,
    updated_at: '2026-11-20T12:00:00Z'
  }
];

let currentLang = 'en';
let currentProjects = [...FALLBACK_PROJECTS];
let liveRepoCount = null;
let copyResetTimer = null;
let cmdFiltered = [];
let cmdActiveIndex = 0;

function t() {
  return TRANSLATIONS[currentLang] || TRANSLATIONS.en;
}

/* ==================== LANGUAGE (EN / PT-PT) ==================== */

function updateThemeButtonLabel() {
  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const strings = t();
  btn.textContent = currentTheme === 'dark' ? strings.themeLight : strings.themeDark;
  btn.setAttribute('aria-label', strings.themeAria);
}

function updateRepoSyncNote() {
  const noteEl = document.getElementById('repo-sync-note');
  if (!noteEl) return;
  const strings = t();
  noteEl.textContent =
    liveRepoCount !== null ? strings.reposLive(liveRepoCount) : strings.githubLive;
}

function applyLanguage(lang) {
  currentLang = lang === 'pt' ? 'pt' : 'en';
  const strings = t();

  document.documentElement.setAttribute('lang', strings.htmlLang);
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', strings.metaDescription);

  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) {
    langBtn.textContent = strings.langBtn;
    langBtn.setAttribute('aria-label', strings.langAria);
  }

  const openCmdBtn = document.getElementById('open-cmd-btn');
  if (openCmdBtn) openCmdBtn.setAttribute('aria-label', strings.cmdOpenAria);

  updateThemeButtonLabel();

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && strings.text[key]) {
      el.textContent = strings.text[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (key && strings.html[key]) {
      el.innerHTML = strings.html[key];
    }
  });

  const copyState = document.getElementById('copy-email-state');
  if (copyState && !copyResetTimer) {
    copyState.textContent = strings.copyIdle;
  }

  const cmdInput = document.getElementById('cmd-input');
  if (cmdInput) {
    cmdInput.setAttribute('placeholder', strings.cmdPlaceholder);
  }

  updateRepoSyncNote();
  renderProjects(currentProjects);

  const backdrop = document.getElementById('cmd-backdrop');
  if (backdrop && !backdrop.hidden && cmdInput) {
    renderCommandResults(cmdInput.value);
  }

  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch {}
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'pt' : 'en');
}

/* ==================== THEME (DARK / LIGHT) ==================== */

function applyTheme(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', normalized);
  updateThemeButtonLabel();
  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch {}
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

/* ==================== CLOCK & PROJECTS ==================== */

function updatePortugalClock() {
  const clockEl = document.getElementById('pt-clock');
  if (!clockEl) return;

  const now = new Date();
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Lisbon',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(now);

  clockEl.textContent = formatted;
  clockEl.setAttribute('datetime', now.toISOString());
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeHttpsUrl(url, fallback) {
  try {
    const parsed = new URL(String(url));
    if (parsed.protocol === 'https:') return parsed.href;
  } catch {}
  return fallback;
}

const PROJECT_PREVIEWS = {
  couchswitch: 'assets/couchswitch-preview.png'
};

function renderProjects(repos) {
  currentProjects = repos;
  const container = document.getElementById('projects-list');
  if (!container) return;

  const strings = t();
  container.innerHTML = '';

  repos.forEach((repo) => {
    const parsedYear = repo.updated_at ? new Date(repo.updated_at).getFullYear() : NaN;
    const year = Number.isFinite(parsedYear) ? String(parsedYear) : '';
    const lang = repo.language || 'Code';
    const starCount = Number(repo.stargazers_count) || 0;
    const stars = starCount > 0 ? `<span>${starCount}★</span>` : '';
    const key = String(repo.name || '').toLowerCase();
    const description = Object.hasOwn(strings.projectDescriptions, key)
      ? strings.projectDescriptions[key]
      : repo.description || strings.repoFallbackDesc;
    const previewSrc = Object.hasOwn(PROJECT_PREVIEWS, key) ? PROJECT_PREVIEWS[key] : '';
    const previewHtml = previewSrc
      ? `<div class="project-preview-card" aria-hidden="true"><img src="${previewSrc}" alt="${escapeHtml(repo.name)} preview" loading="lazy" /></div>`
      : '';

    const link = document.createElement('a');
    link.className = 'project-item';
    link.href = safeHttpsUrl(repo.html_url, `https://github.com/${GITHUB_USER}`);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    link.innerHTML = `
      <div class="project-header">
        <span class="project-title">${escapeHtml(repo.name)}</span>
        <span class="project-meta mono">
          <span>${escapeHtml(lang)}</span>
          ${stars}
          <span>${escapeHtml(year)}</span>
          <span class="project-arrow">&#8599;</span>
        </span>
      </div>
      <p class="project-desc">${escapeHtml(description)}</p>
      ${previewHtml}
    `;

    container.appendChild(link);
  });
}

async function syncGitHubProjects() {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=8`);
    if (!res.ok) return;
    const data = await res.json();
    const filtered = data.filter(
      (r) =>
        !r.fork &&
        !['marceloxf.dev', 'portfolio', GITHUB_USER.toLowerCase()].includes(r.name.toLowerCase())
    );
    if (filtered.length > 0) {
      liveRepoCount = filtered.length;
      renderProjects(filtered);
      updateRepoSyncNote();
    }
  } catch {
    // Keep curated fallback silently if offline
  }
}

async function copyEmailToClipboard() {
  const state = document.getElementById('copy-email-state');
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    if (state) {
      state.textContent = t().copyDone;
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyResetTimer = null;
        state.textContent = t().copyIdle;
      }, 1800);
    }
  } catch {
    window.location.href = `mailto:${CONTACT_EMAIL}`;
  }
}

/* ==================== COMMAND PALETTE (CTRL+K) ==================== */

function getAllCommands() {
  const strings = t();
  const projectCommands = currentProjects.map((repo) => ({
    label: repo.name,
    tag: repo.language || strings.cmdTags.project,
    run: () =>
      window.open(
        safeHttpsUrl(repo.html_url, `https://github.com/${GITHUB_USER}`),
        '_blank',
        'noopener,noreferrer'
      )
  }));

  return [
    ...projectCommands,
    {
      label: strings.cmdLabels.toggleTheme,
      tag: strings.cmdTags.action,
      run: () => toggleTheme()
    },
    {
      label: strings.cmdLabels.toggleLang,
      tag: strings.cmdTags.action,
      run: () => toggleLanguage()
    },
    {
      label: strings.cmdLabels.copyEmail,
      tag: strings.cmdTags.action,
      run: () => copyEmailToClipboard()
    },
    {
      label: strings.cmdLabels.openGithub,
      tag: strings.cmdTags.link,
      run: () => window.open(`https://github.com/${GITHUB_USER}`, '_blank', 'noopener,noreferrer')
    },
    {
      label: strings.cmdLabels.openSteam,
      tag: strings.cmdTags.link,
      run: () => window.open('https://steamcommunity.com/id/marceloxf', '_blank', 'noopener,noreferrer')
    },
    {
      label: strings.cmdLabels.jumpAbout,
      tag: strings.cmdTags.section,
      run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      label: strings.cmdLabels.jumpWork,
      tag: strings.cmdTags.section,
      run: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      label: strings.cmdLabels.jumpNow,
      tag: strings.cmdTags.section,
      run: () => document.getElementById('now')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      label: strings.cmdLabels.jumpSetup,
      tag: strings.cmdTags.section,
      run: () => document.getElementById('setup')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      label: strings.cmdLabels.jumpContact,
      tag: strings.cmdTags.section,
      run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  ];
}

function openCommandPalette() {
  const backdrop = document.getElementById('cmd-backdrop');
  const input = document.getElementById('cmd-input');
  if (!backdrop || !input) return;

  backdrop.hidden = false;
  input.value = '';
  cmdActiveIndex = 0;
  renderCommandResults('');
  input.focus();
}

function closeCommandPalette() {
  const backdrop = document.getElementById('cmd-backdrop');
  if (backdrop) backdrop.hidden = true;
}

function renderCommandResults(query) {
  const resultsEl = document.getElementById('cmd-results');
  if (!resultsEl) return;

  const q = query.trim().toLowerCase();
  const all = getAllCommands();
  cmdFiltered = q
    ? all.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q))
    : all;

  if (cmdActiveIndex >= cmdFiltered.length) cmdActiveIndex = 0;

  resultsEl.innerHTML = '';
  if (cmdFiltered.length === 0) {
    resultsEl.innerHTML = `<div class="cmd-empty mono">${escapeHtml(t().cmdEmpty)}</div>`;
    return;
  }

  cmdFiltered.forEach((cmd, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cmd-item${idx === cmdActiveIndex ? ' active' : ''}`;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(idx === cmdActiveIndex));
    btn.innerHTML = `<span>${escapeHtml(cmd.label)}</span><span class="cmd-item-tag">${escapeHtml(cmd.tag)}</span>`;
    btn.addEventListener('mouseenter', () => {
      cmdActiveIndex = idx;
      highlightActiveCommand();
    });
    btn.addEventListener('click', () => {
      closeCommandPalette();
      cmd.run();
    });
    resultsEl.appendChild(btn);
  });
}

function highlightActiveCommand() {
  const items = document.querySelectorAll('#cmd-results .cmd-item');
  items.forEach((el, idx) => {
    const isActive = idx === cmdActiveIndex;
    el.classList.toggle('active', isActive);
    el.setAttribute('aria-selected', String(isActive));
  });
}

function setupCommandPalette() {
  const openBtn = document.getElementById('open-cmd-btn');
  const backdrop = document.getElementById('cmd-backdrop');
  const input = document.getElementById('cmd-input');

  openBtn?.addEventListener('click', openCommandPalette);

  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCommandPalette();
  });

  input?.addEventListener('input', (e) => {
    cmdActiveIndex = 0;
    renderCommandResults(e.target.value);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop?.hidden) openCommandPalette();
      else closeCommandPalette();
      return;
    }

    if (backdrop?.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeCommandPalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdFiltered.length > 0) {
        cmdActiveIndex = (cmdActiveIndex + 1) % cmdFiltered.length;
        highlightActiveCommand();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdFiltered.length > 0) {
        cmdActiveIndex = (cmdActiveIndex - 1 + cmdFiltered.length) % cmdFiltered.length;
        highlightActiveCommand();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = cmdFiltered[cmdActiveIndex];
      if (chosen) {
        closeCommandPalette();
        chosen.run();
      }
    }
  });
}

function setupPixelPreview() {
  const row = document.getElementById('pixel-preview-row');
  const video = document.getElementById('pixel-preview-video');
  if (!row || !video) return;

  const playFromStart = () => {
    try {
      video.currentTime = 0;
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {}
  };

  const resetVideo = () => {
    try {
      video.pause();
      video.currentTime = 0;
    } catch {}
  };

  row.addEventListener('mouseenter', playFromStart);
  row.addEventListener('mouseleave', () => {
    row.classList.remove('is-open');
    resetVideo();
  });

  row.addEventListener('click', () => {
    const opening = !row.classList.contains('is-open');
    row.classList.toggle('is-open', opening);
    if (opening) playFromStart();
    else resetVideo();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme) applyTheme(savedTheme);
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    if (savedLang) currentLang = savedLang === 'pt' ? 'pt' : 'en';
  } catch {}

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updatePortugalClock();
  setInterval(updatePortugalClock, 1000);

  applyLanguage(currentLang);
  syncGitHubProjects();

  document.getElementById('lang-toggle-btn')?.addEventListener('click', toggleLanguage);
  document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
  document.getElementById('copy-email-btn')?.addEventListener('click', copyEmailToClipboard);
  setupPixelPreview();
  setupCommandPalette();
});
