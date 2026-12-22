// Tira prints das demos públicas: npm run shots  (usa o Chrome instalado)
import { chromium } from 'playwright';
import { projects } from '../src/data/projects.ts';

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=default', '--ignore-gpu-blocklist'] });
const only = process.argv[2];
for (const p of projects.filter((p) => p.demo && (!only || p.slug === only))) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark', locale: 'pt-BR' });
  await page.goto(p.demo, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(Number(process.argv[3] ?? 6000));
  await page.screenshot({ path: `src/assets/shots/${p.slug}.png` });
  console.log('ok', p.slug);
  await page.close();
}
await browser.close();
