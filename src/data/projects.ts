/**
 * TODO O CONTEÚDO EDITÁVEL DO SITE ESTÁ AQUI (perfil, projetos, trajetória, habilidades).
 * Textos têm sempre duas versões: { pt, en }.
 */
export type Lang = 'pt' | 'en';
export type Text = Record<Lang, string>;
export type Area = 'fullstack' | 'ai' | 'games';

export type Media =
  | { type: 'image'; file: string; alt: Text } // file: relativo a src/assets/shots/ (png, jpg, webp, gif)
  | { type: 'video'; src: string; poster: string; alt: Text } // src: em public/; poster: arquivo de src/assets/shots/
  | { type: 'placeholder'; label: Text };

export interface Project {
  slug: string;
  name: string;
  subtitle?: Text;
  areas: Area[];
  what: Text;
  problem: Text;
  did: Text;
  features?: Text[];
  solved?: Text[];
  platforms?: string;
  stack: string[];
  demo?: string;
  code?: string;
  /** true = botão "Jogar aqui" (a demo precisa permitir iframe) */
  playable?: boolean;
  media: Media[];
}

export const profile = {
  name: 'Gustavo Martins',
  email: 'gustavo.mnf12@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gustavo-martins-neves-furtado-70740b341',
  github: 'https://github.com/astrals2',
  /** PDFs em public/ (um por idioma). Se faltar o arquivo, o botão mostra "em breve". */
  cv: { pt: '/curriculo-gustavo-martins.pdf', en: '/resume-gustavo-martins.pdf' } satisfies Text,
  location: 'Montes Claros, MG, Brasil',
};

const shot = (file: string, pt: string, en: string): Media => ({ type: 'image', file, alt: { pt, en } });
const clip = (name: string, poster: string, pt: string, en: string): Media => ({ type: 'video', src: `/media/${name}.webm`, poster, alt: { pt, en } });
const slot = (pt: string, en: string): Media => ({ type: 'placeholder', label: { pt, en } });

export const projects: Project[] = [
  {
    slug: 'codit',
    name: 'Codit',
    subtitle: { pt: 'Projeto principal', en: 'Main project' },
    areas: ['fullstack', 'ai'],
    what: {
      pt: 'Plataforma para aprender programação criando projetos reais. Nasceu como meu TCC, apresentado em dezembro de 2026, e virou um produto completo.',
      en: 'A platform for learning to code by building real projects. It started as my final course project, presented in December 2026, and grew into a complete product.',
    },
    problem: {
      pt: 'Aprender programação criando projetos reais, sem instalar nada e sem receber a resposta pronta.',
      en: 'Learning to code by building real projects, with nothing to install and no ready-made answers.',
    },
    did: {
      pt: 'Fiz o projeto inteiro sozinho: estúdio de código, trilhas, tutor de IA, comunidade, voz e os apps.',
      en: 'I built the whole project on my own: code studio, learning tracks, AI tutor, community, voice and apps.',
    },
    features: [
      { pt: 'Estúdio multi-arquivo com execução isolada no navegador: HTML/CSS/JS em iframe sandbox, Python via Pyodide em Web Worker, SQL e outras linguagens', en: 'Multi-file studio with isolated in-browser execution: HTML/CSS/JS in a sandboxed iframe, Python through Pyodide in a Web Worker, SQL and other languages' },
      { pt: 'Trilhas de JavaScript e Python com testes automáticos, XP, revisão espaçada e desafio diário', en: 'JavaScript and Python tracks with automated tests, XP, spaced review and a daily challenge' },
      { pt: 'Octopy, tutor de IA que orienta com perguntas em vez de dar a resposta', en: 'Octopy, an AI tutor that guides with questions instead of handing out the answer' },
      { pt: 'Comunidade com perfis, feed de projetos, curtidas, comentários e clonagem', en: 'Community with profiles, project feed, likes, comments and cloning' },
      { pt: 'Mensagens, grupos de até 10 pessoas e salas de voz com compartilhamento de tela', en: 'Messages, groups of up to 10 people and voice rooms with screen sharing' },
      { pt: 'Turmas para professores, certificados com código de verificação, painel de administração e emblemas', en: 'Classes for teachers, certificates with verification codes, admin panel and badges' },
    ],
    solved: [
      { pt: 'Ligação de voz WebRTC que falhava entre contas novas e em grupos.', en: 'WebRTC voice calls that failed between new accounts and in groups.' },
      { pt: 'Sandboxes de Python, SQL e HTML/JS que travavam no watchdog.', en: 'Python, SQL and HTML/JS sandboxes that hung on the watchdog.' },
    ],
    platforms: 'Web (PWA) · Windows (Tauri v2) · Android (Capacitor)',
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Postgres', 'Auth', 'Realtime', 'Edge Functions', 'RLS', 'WebRTC', 'Cloudflare TURN', 'Firebase', 'Vitest', 'Playwright', 'Vercel'],
    demo: 'https://codit-omega.vercel.app',
    code: 'https://github.com/astrals2/Codit',
    media: [
      shot('codit.png', 'Tela inicial do Codit', 'Codit home screen'),
      clip('codit', 'codit-desafio.png', 'Vídeo: desafio rápido na página inicial do Codit, com resposta do Octopy', 'Video: quick challenge on the Codit home page, with Octopy replying'),
      shot('codit-desafio.png', 'Octopy comentando a resposta de um desafio', 'Octopy commenting on a challenge answer'),
      slot('Print do estúdio de código (exige login)', 'Code studio screenshot (requires login)'),
    ],
  },
  {
    slug: 'after-the-bell',
    name: 'After the Bell',
    areas: ['games'],
    what: { pt: 'RPG narrativo 2D com história própria, escrita por mim, dividido em capítulos e com controles de toque para celular.', en: '2D narrative RPG with an original story I wrote, split into chapters, with touch controls for phones.' },
    problem: { pt: 'Contar uma história própria num RPG que funcione bem também no celular.', en: 'Telling an original story in an RPG that also plays well on a phone.' },
    did: { pt: 'Escrevi a história e desenvolvi o jogo em Phaser 3, com capítulos, controles de toque e versão Android.', en: 'I wrote the story and built the game in Phaser 3, with chapters, touch controls and an Android build.' },
    stack: ['Phaser 3', 'JavaScript', 'Vite', 'Capacitor', 'Vitest', 'GitHub Actions'],
    demo: 'https://after-the-bell-zeta.vercel.app',
    code: 'https://github.com/astrals2/After-the-Bell',
    playable: true,
    media: [shot('after-the-bell.png', 'Tela inicial do After the Bell', 'After the Bell title screen'), clip('after-the-bell', 'after-the-bell-4.png', 'Vídeo: início de uma partida e primeiro diálogo', 'Video: starting a new game and the first dialogue'), shot('after-the-bell-4.png', 'Quarto do protagonista com caixa de diálogo', 'Protagonist’s bedroom with a dialogue box')],
  },
  {
    slug: 'veyrath',
    name: 'Veyrath',
    subtitle: { pt: 'Atlas da Aurora', en: 'Atlas da Aurora' },
    areas: ['games'],
    what: { pt: 'Action-RPG 3D de mundo aberto em estilo anime, no navegador: explorar, cumprir missões e lutar, com câmera controlada pelo mouse.', en: 'Anime-style open-world 3D action RPG in the browser: explore, complete quests and fight, with a mouse-controlled camera.' },
    problem: { pt: 'Levar um jogo 3D para o navegador, sem instalação.', en: 'Bringing a 3D game to the browser, with no install.' },
    did: { pt: 'Desenvolvi o jogo com Three.js e WebGL: renderização 3D, animações de personagens, combate e câmera.', en: 'I built the game with Three.js and WebGL: 3D rendering, character animations, combat and camera.' },
    stack: ['Three.js', 'JavaScript', 'WebGL', 'VRM', 'Vite'],
    demo: 'https://veyrath-dev.vercel.app',
    code: 'https://github.com/astrals2/Veyrath',
    playable: true,
    media: [shot('veyrath-c.png', 'Personagem com espada em chamas na Vila de Avelume', 'Character with a flaming sword in the village of Avelume'), clip('veyrath', 'veyrath-a.png', 'Vídeo: exploração da vila em terceira pessoa', 'Video: exploring the village in third person'), shot('veyrath-a.png', 'Praça da vila com fonte, personagens e controles na tela', 'Village square with fountain, characters and on-screen controls')],
  },
  {
    slug: 'astral-builds',
    name: 'Astral Builds',
    areas: ['fullstack'],
    what: { pt: 'Site de builds de jogos em que cada número mostra a fórmula, a fonte e o que fica de fora. Catálogo de 142 jogos com dados em JSON.', en: 'Game build site where every number shows its formula, its source and what it leaves out. Catalog of 142 games with data in JSON.' },
    problem: { pt: 'Saber de onde vem cada número de uma build.', en: 'Knowing where each number in a build comes from.' },
    did: { pt: 'Desenvolvi o site em Next.js e TypeScript, com catálogo de 142 jogos em JSON e cada cálculo explicado na tela.', en: 'I built the site in Next.js and TypeScript, with a 142-game JSON catalog and every calculation explained on screen.' },
    stack: ['Next.js', 'TypeScript', 'JSON', 'Vercel'],
    demo: 'https://astral-builds.vercel.app',
    code: 'https://github.com/astrals2/astral-builds',
    media: [shot('astral-builds.png', 'Página inicial do Astral Builds', 'Astral Builds home page'), shot('astral-builds-build.png', 'Página de uma build explicando como ela foi encontrada', 'A build page explaining how it was found'), shot('astral-builds-formula.png', 'Premissas e alternativas de cada peça da build', 'Assumptions and alternatives for each slot of the build')],
  },
];

export const skills: { group: Text; items: (string | Text)[] }[] = [
  { group: { pt: 'Front-end', en: 'Front-end' }, items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vite', 'PWA'] },
  { group: { pt: 'Back-end e dados', en: 'Back-end and data' }, items: ['Supabase', 'Postgres', 'SQL', 'Auth', 'RLS', 'Realtime', 'Edge Functions', 'WebRTC', 'Cloudflare TURN', 'Firebase (push)', 'JSON'] },
  { group: { pt: 'Jogos', en: 'Games' }, items: ['Phaser 3', 'Three.js', 'WebGL', 'VRM'] },
  {
    group: { pt: 'IA e ferramentas', en: 'AI and tooling' },
    items: [{ pt: 'Tutor de IA (Octopy)', en: 'AI tutor (Octopy)' }, 'Pyodide', 'Web Workers', 'Vitest', 'Playwright', 'GitHub Actions', 'Vercel', 'Tauri v2', 'Capacitor'],
  },
];

/** Do mais recente para o mais antigo. Sem `date` = sem data exibida (complete se quiser). */
export const timeline: { date?: Text; title: Text; detail: Text }[] = [
  { date: { pt: 'dez 2026', en: 'Dec 2026' }, title: { pt: 'TCC: Codit', en: 'Final course project: Codit' }, detail: { pt: 'Apresentado em 14/12/2026. Depois virou um produto completo.', en: 'Presented on December 14, 2026. Later grew into a complete product.' } },
  { date: { pt: 'dez 2026', en: 'Dec 2026' }, title: { pt: 'Técnico em Desenvolvimento de Sistemas', en: 'Systems Development technical degree' }, detail: { pt: 'Proz Educação, Montes Claros, de fev 2025 a dez 2026. Ensino médio concluído em 2026.', en: 'Proz Educação, Montes Claros, Feb 2025 to Dec 2026. High school completed in 2026.' } },
  { date: { pt: 'dez 2024', en: 'Dec 2024' }, title: { pt: 'Front-End Developer', en: 'Front-End Developer' }, detail: { pt: 'Certificação Mimo.', en: 'Mimo certification.' } },
  { title: { pt: 'Python AI Developer', en: 'Python AI Developer' }, detail: { pt: 'Certificação Mimo.', en: 'Mimo certification.' } },
  { title: { pt: '1º lugar em competição interna de programação', en: '1st place in an internal programming contest' }, detail: { pt: '15 questões, plataforma Beecrowd.', en: '15 problems, on the Beecrowd platform.' } },
  { title: { pt: 'OBI, 2 participações', en: 'OBI, 2 entries' }, detail: { pt: 'Olimpíada Brasileira de Informática.', en: 'Brazilian Olympiad in Informatics.' } },
];
