// Renders the one-pager pages to PDF (A4 and US Letter) from a running preview
// server. Usage: npm run build && npx astro preview --port 4403 &
//   node scripts/make-onepager-pdfs.mjs http://localhost:4403
// Output: public/one-pagers/pdf/. Rebuild afterwards so the PDFs ship.
import { chromium } from 'playwright';
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:4403';
const out = 'public/one-pagers/pdf';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
const page = await browser.newPage();
for (const slug of ['foundations', 'leaders', 'firms']) {
  await page.goto(`${base}/one-pagers/${slug}/`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; } await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); await document.fonts.ready; });
  for (const format of ['A4', 'Letter']) {
    const file = `${out}/roshai-one-pager-${slug}-${format.toLowerCase()}.pdf`;
    await page.pdf({ path: file, format, printBackground: true, preferCSSPageSize: false });
    console.log(file, Math.round(fs.statSync(file).size / 1024) + ' KB');
  }
}
await browser.close();
