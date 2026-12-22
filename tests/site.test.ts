import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { projects } from '../src/data/projects';
import { konami } from '../src/lib/konami';
import { run, type TerminalContext } from '../src/lib/terminal';

const ctx: TerminalContext = { lang: 'pt', projects, email: 'a@b.c', linkedin: 'l', github: 'g', cv: null };

describe('terminal', () => {
  it('abre projeto pelo nome com espaços', () => {
    expect(run('abrir after the bell', ctx).action).toEqual({ type: 'open', slug: 'after-the-bell' });
  });
  it('avisa quando não há currículo', () => {
    expect(run('curriculo', ctx)).toEqual({ lines: ['Currículo em breve.'] });
  });
  it('explica comando desconhecido', () => {
    expect(run('xyz', ctx).lines[0]).toContain('help');
  });
});

describe('konami', () => {
  it('dispara só com a sequência completa', () => {
    const feed = konami();
    const keys = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    expect(keys.map(feed)).toEqual([...Array(9).fill(false), true]);
  });
});

describe('dados dos projetos', () => {
  it('slugs são únicos', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });
  it('todo print citado existe', () => {
    for (const p of projects)
      for (const m of p.media)
        if (m.type === 'image') expect(existsSync(`src/assets/shots/${m.file}`), m.file).toBe(true);
        else if (m.type === 'video') {
          expect(existsSync(`public${m.src}`), m.src).toBe(true);
          expect(existsSync(`src/assets/shots/${m.poster}`), m.poster).toBe(true);
        }
  });
});
