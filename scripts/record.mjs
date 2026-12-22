// Grava clipes e prints das demos públicas: node scripts/record.mjs [slug]
// Precisa uma vez de: npx playwright install ffmpeg
import { chromium } from 'playwright';
import { rmSync } from 'node:fs';

const wait = (page, ms) => page.waitForTimeout(ms);
const hold = async (page, key, ms) => { await page.keyboard.down(key); await wait(page, ms); await page.keyboard.up(key); };
const shot = (page, name) => page.screenshot({ path: `src/assets/shots/${name}.png` });

const scenes = {
  codit: {
    url: 'https://codit-omega.vercel.app',
    async play(page) {
      await wait(page, 1500);
      await page.getByRole('button', { name: '24', exact: true }).click();
      await wait(page, 2500);
      await page.getByRole('button', { name: '8', exact: true }).click();
      await wait(page, 2500);
      await shot(page, 'codit-desafio');
      for (let i = 0; i < 40; i++) { await page.mouse.wheel(0, 45); await wait(page, 90); }
      await wait(page, 1200);
    },
  },
  'after-the-bell': {
    url: 'https://after-the-bell-zeta.vercel.app',
    async play(page) {
      await wait(page, 1500);
      for (let i = 0; i < 14; i++) {
        await page.keyboard.press('Enter');
        await wait(page, 1400);
        if ([4, 8, 13].includes(i)) await shot(page, `after-the-bell-${i}`);
      }
    },
  },
  veyrath: {
    url: 'https://veyrath-dev.vercel.app',
    loadMs: 35000,
    async play(page) {
      await page.mouse.click(640, 580);
      await wait(page, 4000);
      await shot(page, 'veyrath-a');
      await hold(page, 'w', 2500);
      for (let i = 0; i < 30; i++) { await page.mouse.move(640 + i * 12, 400); await wait(page, 50); }
      await shot(page, 'veyrath-b');
      await hold(page, 'w', 2500);
      await hold(page, 'd', 1200);
      await page.mouse.click(640, 400);
      await wait(page, 1500);
      await shot(page, 'veyrath-c');
    },
  },
  'astral-builds': {
    url: 'https://astral-builds.vercel.app/games/summoners-war-sky-arena/builds/liliana-damage',
    async play(page) {
      await wait(page, 1000);
      await shot(page, 'astral-builds-build');
      for (let i = 0; i < 35; i++) { await page.mouse.wheel(0, 40); await wait(page, 100); }
      await wait(page, 1500);
      await shot(page, 'astral-builds-formula');
    },
  },
};

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=default', '--ignore-gpu-blocklist'] });
for (const [slug, scene] of Object.entries(scenes)) {
  if (process.argv[2] && process.argv[2] !== slug) continue;
  const size = { width: 1280, height: 800 };
  const started = Date.now();
  const context = await browser.newContext({ viewport: size, recordVideo: { dir: '.video', size }, colorScheme: 'dark', locale: 'pt-BR' });
  const page = await context.newPage();
  try {
    await page.goto(scene.url, { waitUntil: 'load', timeout: 60000 });
    await wait(page, scene.loadMs ?? 5000);
    const skip = (Date.now() - started) / 1000; // trecho de carregamento, cortado depois
    await scene.play(page);
    const video = page.video();
    await context.close();
    await video.saveAs(`.video/${slug}.webm`);
    console.log('ok', slug, skip.toFixed(1));
  } catch (error) {
    console.log('falhou', slug, error.message.split('\n')[0]);
    await context.close();
  }
}
await browser.close();
