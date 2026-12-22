import type { Lang } from '../data/projects';

export interface TerminalContext {
  lang: Lang;
  projects: { slug: string; name: string }[];
  email: string;
  linkedin: string;
  github: string;
  cv: string | null;
}

export type Action =
  | { type: 'goto'; id: string }
  | { type: 'open'; slug: string }
  | { type: 'download'; href: string }
  | { type: 'theme' }
  | { type: 'clear' }
  | { type: 'close' };

export interface Result {
  lines: string[];
  action?: Action;
}

export function run(input: string, ctx: TerminalContext): Result {
  const [command = '', ...args] = input.trim().toLowerCase().split(/\s+/);
  const pt = ctx.lang === 'pt';

  switch (command) {
    case '':
      return { lines: [] };
    case 'help':
    case 'ajuda':
      return {
        lines: pt
          ? ['projetos          lista os projetos', 'abrir <nome>      abre os detalhes de um projeto', 'contato           mostra e-mail e links', 'curriculo         baixa o PDF', 'tema              alterna claro/escuro', 'limpar            limpa a tela', 'sair              fecha o terminal']
          : ['projects          list projects', 'open <name>       open project details', 'contact           email and links', 'resume            download the PDF', 'theme             toggle light/dark', 'clear             clear the screen', 'exit              close the terminal'],
      };
    case 'projetos':
    case 'projects':
      return { lines: ctx.projects.map((p) => p.slug), action: { type: 'goto', id: 'projetos' } };
    case 'abrir':
    case 'open': {
      const wanted = args.join('-');
      const found = ctx.projects.find((p) => p.slug === wanted);
      if (found) return { lines: [found.name], action: { type: 'open', slug: found.slug } };
      return { lines: [pt ? `Projeto não encontrado. Opções: ${ctx.projects.map((p) => p.slug).join(', ')}` : `Project not found. Options: ${ctx.projects.map((p) => p.slug).join(', ')}`] };
    }
    case 'contato':
    case 'contact':
      return { lines: [ctx.email, ctx.linkedin, ctx.github] };
    case 'curriculo':
    case 'currículo':
    case 'resume':
    case 'cv':
      return ctx.cv
        ? { lines: ['PDF'], action: { type: 'download', href: ctx.cv } }
        : { lines: [pt ? 'Currículo em breve.' : 'Résumé coming soon.'] };
    case 'tema':
    case 'theme':
      return { lines: [], action: { type: 'theme' } };
    case 'limpar':
    case 'clear':
      return { lines: [], action: { type: 'clear' } };
    case 'sair':
    case 'exit':
      return { lines: [], action: { type: 'close' } };
    default:
      return { lines: [pt ? `Comando desconhecido: ${command}. Digite help.` : `Unknown command: ${command}. Type help.`] };
  }
}
