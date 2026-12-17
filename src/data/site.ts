export const GITHUB_USER = 'marceloxf';
export const CONTACT_EMAIL = 'marcelo@marceloxf.dev';
export const STEAM_URL = 'https://steamcommunity.com/id/marceloxf';
export const THEME_STORAGE_KEY = 'marceloxf-theme';
export const LANG_STORAGE_KEY = 'marceloxf-lang';
export const NOW_DATE = 'NOV 2026';

export interface ProjectRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  updated_at: string;
  fork?: boolean;
}

export interface SetupSpec {
  key: string;
  i18nKey?: string;
  value: string;
}

export const PROJECT_PREVIEWS: Record<string, string> = {
  couchswitch: '/assets/couchswitch-preview.png'
};

export const SETUP_SPECS: SetupSpec[] = [
  { key: 'CPU', value: 'AMD Ryzen 7 5700X3D' },
  { key: 'GPU', value: 'AMD Radeon RX 6800 XT (16GB)' },
  { key: 'MEMORY', i18nKey: 'setup.memory', value: '32 GB DDR4 @ 3600MHz' },
  { key: 'DESK', i18nKey: 'setup.desk', value: 'AOC 25G4S — 1080p @ 300Hz' },
  { key: 'COUCH', i18nKey: 'setup.couch', value: 'TCL 43C655 — 4K @ 60Hz' },
  {
    key: 'PERIPHERALS',
    i18nKey: 'setup.peripherals',
    value: 'Polar 65HE / Lamzu Atlantis Mini Champions Edition / Kurosun Samurai'
  },
  {
    key: 'SIMRIG',
    value: 'Fanatec CSL DD (8Nm) / CSL Pedals Load Cell / SHH Shifter Thorn / GT Omega ART'
  }
];

export const FALLBACK_PROJECTS: ProjectRepo[] = [
  {
    name: 'CouchSwitch',
    description:
      'Turn a Linux or Windows PC into a 1-click living room console for any TV with Virtual HDMI-CEC, exclusive display switching, native audio routing, and hardware-aware game optimization.',
    language: 'C#',
    html_url: `https://github.com/${GITHUB_USER}/CouchSwitch`,
    stargazers_count: 0,
    updated_at: '2026-11-28T17:00:00Z'
  },
  {
    name: 'Limbus-Company-Wiki',
    description:
      'Mobile companion app for Limbus Company: Identity & E.G.O catalog, teambuilder with shake-to-randomize, and maintenance alerts. Academic coursework for Mobile Application Programming (CTeSP-TPSI).',
    language: 'TypeScript',
    html_url: `https://github.com/${GITHUB_USER}/Limbus-Company-Wiki`,
    stargazers_count: 0,
    updated_at: '2026-11-20T12:00:00Z'
  }
];
