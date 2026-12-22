// Gera as imagens de prévia (Open Graph): npm run og
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const shot = `data:image/png;base64,${readFileSync('src/assets/shots/codit.png').toString('base64')}`;
const copy = {
  pt: ['Desenvolvedor full-stack júnior', 'Disponível para trabalho remoto'],
  en: ['Junior full-stack developer', 'Available for remote work'],
};
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, [role, badge]] of Object.entries(copy)) {
  await page.setContent(`<body style="margin:0;width:1200px;height:630px;overflow:hidden;background:#0e0e0c;color:#f2f0e9;font-family:Segoe UI,system-ui,sans-serif;position:relative">
    <div style="position:absolute;left:72px;top:64px;font-size:92px;font-weight:800;letter-spacing:-3px">Gustavo Martins</div>
    <div style="position:absolute;left:76px;top:196px;font-size:36px">${role}</div>
    <div style="position:absolute;left:76px;top:254px;font-size:26px;color:#ff6b2c">● ${badge}</div>
    <img src="${shot}" style="position:absolute;left:76px;top:330px;width:1048px;border:1px solid #33332d;border-radius:8px">
  </body>`);
  await page.screenshot({ path: `public/og-${lang}.png` });
}
await browser.close();
