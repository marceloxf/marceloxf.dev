import {
  CONTACT_EMAIL,
  FALLBACK_PROJECTS,
  GITHUB_USER,
  LANG_STORAGE_KEY,
  PROJECT_PREVIEWS,
  STEAM_URL,
  THEME_STORAGE_KEY,
  type ProjectRepo
} from '../data/site';
import { TRANSLATIONS, type Lang, type TranslationBundle } from '../i18n/translations';

interface CommandItem {
  label: string;
  tag: string;
  run: () => void;
}

let currentLang: Lang = 'en';
let currentProjects: ProjectRepo[] = [...FALLBACK_PROJECTS];
let liveRepoCount: number | null = null;
let copyResetTimer: ReturnType<typeof setTimeout> | null = null;
let cmdFiltered: CommandItem[] = [];
let cmdActiveIndex = 0;

function t(): TranslationBundle {
  return TRANSLATIONS[currentLang] || TRANSLATIONS.en;
}

function updateThemeButtonLabel(): void {
  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const strings = t();
  btn.textContent = currentTheme === 'dark' ? strings.themeLight : strings.themeDark;
  btn.setAttribute('aria-label', strings.themeAria);
}

function updateRepoSyncNote(): void {
  const noteEl = document.getElementById('repo-sync-note');
  if (!noteEl) return;
  const strings = t();
  noteEl.textContent =
    liveRepoCount !== null ? strings.reposLive(liveRepoCount) : strings.githubLive;
}

function applyLanguage(lang: string): void {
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
    if (key && Object.hasOwn(strings.text, key)) {
      el.textContent = strings.text[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (key && Object.hasOwn(strings.html, key)) {
      el.innerHTML = strings.html[key];
    }
  });

  const copyState = document.getElementById('copy-email-state');
  if (copyState && !copyResetTimer) {
    copyState.textContent = strings.copyIdle;
  }

  const cmdInput = document.getElementById('cmd-input') as HTMLInputElement | null;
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

function toggleLanguage(): void {
  applyLanguage(currentLang === 'en' ? 'pt' : 'en');
}

function applyTheme(theme: string): void {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', normalized);
  updateThemeButtonLabel();
  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch {}
}

function toggleTheme(): void {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

function updatePortugalClock(): void {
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

function escapeHtml(str: unknown): string {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeHttpsUrl(url: unknown, fallback: string): string {
  try {
    const parsed = new URL(String(url));
    if (parsed.protocol === 'https:') return parsed.href;
  } catch {}
  return fallback;
}

function renderProjects(repos: ProjectRepo[]): void {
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

async function syncGitHubProjects(): Promise<void> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=8`);
    if (!res.ok) return;
    const data = (await res.json()) as ProjectRepo[];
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

async function copyEmailToClipboard(): Promise<void> {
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

function getAllCommands(): CommandItem[] {
  const strings = t();
  const projectCommands: CommandItem[] = currentProjects.map((repo) => ({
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
      run: () => {
        void copyEmailToClipboard();
      }
    },
    {
      label: strings.cmdLabels.openGithub,
      tag: strings.cmdTags.link,
      run: () => window.open(`https://github.com/${GITHUB_USER}`, '_blank', 'noopener,noreferrer')
    },
    {
      label: strings.cmdLabels.openSteam,
      tag: strings.cmdTags.link,
      run: () => window.open(STEAM_URL, '_blank', 'noopener,noreferrer')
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

function openCommandPalette(): void {
  const backdrop = document.getElementById('cmd-backdrop');
  const input = document.getElementById('cmd-input') as HTMLInputElement | null;
  if (!backdrop || !input) return;

  backdrop.hidden = false;
  input.value = '';
  cmdActiveIndex = 0;
  renderCommandResults('');
  input.focus();
}

function closeCommandPalette(): void {
  const backdrop = document.getElementById('cmd-backdrop');
  if (backdrop) backdrop.hidden = true;
}

function highlightActiveCommand(): void {
  const items = document.querySelectorAll('#cmd-results .cmd-item');
  items.forEach((el, idx) => {
    const isActive = idx === cmdActiveIndex;
    el.classList.toggle('active', isActive);
    el.setAttribute('aria-selected', String(isActive));
  });
}

function renderCommandResults(query: string): void {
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

function setupCommandPalette(): void {
  const openBtn = document.getElementById('open-cmd-btn');
  const backdrop = document.getElementById('cmd-backdrop');
  const input = document.getElementById('cmd-input') as HTMLInputElement | null;

  openBtn?.addEventListener('click', openCommandPalette);

  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCommandPalette();
  });

  input?.addEventListener('input', (e) => {
    cmdActiveIndex = 0;
    const target = e.target as HTMLInputElement;
    renderCommandResults(target.value);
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

function setupPixelPreview(): void {
  const row = document.getElementById('pixel-preview-row');
  const video = document.getElementById('pixel-preview-video') as HTMLVideoElement | null;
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

function init(): void {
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
  void syncGitHubProjects();

  document.getElementById('lang-toggle-btn')?.addEventListener('click', toggleLanguage);
  document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
  document.getElementById('copy-email-btn')?.addEventListener('click', () => {
    void copyEmailToClipboard();
  });
  setupPixelPreview();
  setupCommandPalette();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
