import { CONTACT_EMAIL } from '../data/site';

export type Lang = 'en' | 'pt';

export interface TranslationBundle {
  htmlLang: string;
  metaDescription: string;
  langBtn: string;
  langAria: string;
  themeLight: string;
  themeDark: string;
  themeAria: string;
  cmdOpenAria: string;
  copyIdle: string;
  copyDone: string;
  githubLive: string;
  reposLive: (count: number) => string;
  repoFallbackDesc: string;
  cmdPlaceholder: string;
  cmdEmpty: string;
  cmdTags: {
    project: string;
    action: string;
    link: string;
    section: string;
  };
  cmdLabels: {
    toggleTheme: string;
    toggleLang: string;
    copyEmail: string;
    openGithub: string;
    openSteam: string;
    jumpAbout: string;
    jumpWork: string;
    jumpNow: string;
    jumpSetup: string;
    jumpContact: string;
  };
  text: Record<string, string>;
  html: Record<string, string>;
  projectDescriptions: Record<string, string>;
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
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
        'Turn a Linux or Windows PC into a 1-click living room console for any TV with Virtual HDMI-CEC, exclusive display switching, native audio routing, and hardware-aware game optimization.',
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
        'Transforma um PC Linux ou Windows numa consola de sala com 1 clique para qualquer TV, com HDMI-CEC virtual, troca exclusiva de ecrã, encaminhamento nativo de áudio e otimização de jogos adaptada ao hardware.',
      'limbus-company-wiki':
        'App móvel de suporte para Limbus Company: catálogo de Identities e E.G.O, teambuilder com shake-to-randomize e alertas de manutenção. Projeto académico de Programação de Aplicações Móveis (CTeSP-TPSI).'
    }
  }
};
