import { konami } from '../lib/konami';
import { run, type TerminalContext } from '../lib/terminal';

const $ = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const $$ = <T extends HTMLElement = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
const root = document.documentElement;
const context = JSON.parse($('#context').textContent!) as TerminalContext;
const palette = $<HTMLDialogElement>('#palette');
const terminal = $<HTMLDialogElement>('#terminal');
const toast = $('#toast');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

let toastTimer: number | undefined;
function say(message: string) {
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => (toast.textContent = ''), 4000);
}

function toggleTheme() {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch { /* armazenamento bloqueado: vale só nesta visita */ }
}

function open(dialog: HTMLDialogElement) {
  if (!dialog.open) dialog.showModal();
}
const closeAll = () => $$<HTMLDialogElement>('dialog[open]').forEach((d) => d.close());
const openProject = (slug: string) => { closeAll(); open($<HTMLDialogElement>(`#p-${slug}`)); };
function goto(id: string) {
  closeAll();
  const section = document.getElementById(id);
  section?.scrollIntoView();
  section?.setAttribute('tabindex', '-1');
  section?.focus({ preventScroll: true });
}
function download(href: string) {
  Object.assign(document.createElement('a'), { href, download: '' }).click();
}

function openPalette() {
  closeAll();
  const search = $<HTMLInputElement>('#palette-search');
  search.value = '';
  filterCommands('');
  open(palette);
  search.focus();
}
const visibleCommands = () => $$('[data-command]').filter((b) => !b.parentElement!.hidden);
function filterCommands(query: string) {
  const plain = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  for (const button of $$('[data-command]')) button.parentElement!.hidden = !plain(button.textContent!).includes(plain(query));
  const empty = $('#palette-empty');
  empty.textContent = visibleCommands().length ? '' : empty.dataset.text!;
}
$<HTMLInputElement>('#palette-search').addEventListener('input', (e) => filterCommands((e.target as HTMLInputElement).value));
palette.addEventListener('keydown', (e) => {
  const items = visibleCommands();
  const at = items.indexOf(document.activeElement as HTMLElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? at + 1 : at < 0 ? items.length - 1 : at - 1;
    items[(next + items.length) % items.length]?.focus();
  } else if (e.key === 'Enter' && (e.target as HTMLElement).id === 'palette-search') {
    e.preventDefault();
    items[0]?.click();
  }
});

function filter(area: string) {
  let shown = 0;
  for (const card of $$('[data-areas]')) {
    card.hidden = area !== 'all' && !card.dataset.areas!.split(' ').includes(area);
    card.classList.remove('reveal-pending');
    if (!card.hidden) shown++;
  }
  for (const button of $$('[data-filter]')) button.setAttribute('aria-pressed', String(button.dataset.filter === area));
  const status = $('#filter-status');
  status.textContent = `${shown} ${status.dataset.suffix}`;
}

function play(button: HTMLElement) {
  const stage = button.closest('dialog')!.querySelector<HTMLElement>('[data-stage]')!;
  const frame = Object.assign(document.createElement('iframe'), { src: button.dataset.play!, title: button.dataset.title!, className: 'shot' });
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-pointer-lock allow-popups');
  frame.setAttribute('allow', 'fullscreen; autoplay; gamepad; focus-without-user-activation');
  stage.replaceChildren(frame);
  button.hidden = true;
  frame.focus();
}
// Fechar o modal descarrega o jogo e pausa os vídeos.
for (const dialog of $$<HTMLDialogElement>('dialog')) {
  dialog.addEventListener('close', () => {
    dialog.querySelector('[data-stage]')?.replaceChildren();
    dialog.querySelectorAll<HTMLElement>('[data-play]').forEach((b) => (b.hidden = false));
    dialog.querySelectorAll('video').forEach((v) => v.pause());
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}

document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('button, a');
  if (!el) return;
  const data = el.dataset;
  if ('close' in data) el.closest('dialog')!.close();
  else if (data.open) openProject(data.open);
  else if (data.filter) filter(data.filter);
  else if (data.play) play(el);
  else if ('palette' in data) openPalette();
  else if ('terminal' in data) { closeAll(); open(terminal); $('#terminal-input').focus(); }
  else if ('themeToggle' in data) toggleTheme();
  else if (data.goto) goto(data.goto);
  else if (data.gotoUrl) location.assign(data.gotoUrl);
  else if (data.download) { closeAll(); download(data.download); }
  else if (data.copy) {
    closeAll();
    navigator.clipboard.writeText(data.copy).then(() => say(toast.dataset.copied!), () => say(data.copy!));
  }
});

$('#terminal-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $<HTMLInputElement>('#terminal-input');
  const log = $('#terminal-log');
  const { lines, action } = run(input.value, context);
  for (const text of [`$ ${input.value}`, ...lines]) log.append(Object.assign(document.createElement('div'), { textContent: text }));
  input.value = '';
  if (action?.type === 'clear') log.replaceChildren();
  else if (action?.type === 'close') terminal.close();
  else if (action?.type === 'theme') toggleTheme();
  else if (action?.type === 'open') openProject(action.slug);
  else if (action?.type === 'download') download(action.href);
  log.scrollTop = log.scrollHeight;
});

const feed = konami();
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (palette.open) palette.close();
    else openPalette();
    return;
  }
  if ((e.target as HTMLElement).matches('input, textarea') || !feed(e.key)) return;
  if (root.toggleAttribute('data-arcade')) say(toast.dataset.konami!);
});

if (!reduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-pending');
      observer.unobserve(entry.target);
    }
  });
  // Só esconde o que já está abaixo da dobra: nada pisca no carregamento.
  for (const el of $$('[data-reveal]')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('reveal', 'reveal-pending');
    observer.observe(el);
    el.addEventListener('focusin', () => el.classList.remove('reveal-pending'));
  }
}
