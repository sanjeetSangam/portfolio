// Builds the résumé PDF from resume/resume.md.
//   npm run resume
// Uses an installed Chrome/Chromium (set CHROME_PATH to override the lookup).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { marked } from 'marked';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'resume', 'resume.md');
const CSS = path.join(root, 'resume', 'resume.css');
const OUT = path.join(root, 'public', 'Sanjeet-Kumar-Sangam-Resume.pdf');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);

const escape = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function yearsSince(start, now = new Date()) {
  const [y, m] = String(start).split('-').map(Number);
  return Math.floor((now.getFullYear() * 12 + now.getMonth() - (y * 12 + m - 1)) / 12);
}

function renderHtml() {
  const { data, content } = matter(fs.readFileSync(SRC, 'utf8'));
  const body = marked.parse(content.replaceAll('{{years}}', String(yearsSince(data.careerStart))), { breaks: true });
  // Show the address itself, not just a label: ATS parsers and printed copies can't follow hyperlinks.
  const links = (data.links || []).map((l) => `<a href="${escape(l.url)}">${escape(l.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a>`).join(' · ');
  const contact = [data.email && `<a href="mailto:${escape(data.email)}">${escape(data.email)}</a>`, data.phone && escape(data.phone), data.location && escape(data.location)]
    .filter(Boolean)
    .join(' · ');

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${escape(data.name)} · Résumé</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Instrument+Serif&display=swap">
<style>${fs.readFileSync(CSS, 'utf8')}</style>
</head><body>
<header>
  <div><h1>${escape(data.name)}</h1><div class="title">${escape(data.title)}</div></div>
  <div class="contact">${contact} · ${links}</div>
</header>
<main>${body}</main>
</body></html>`;
}

async function main() {
  const executablePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
  if (!executablePath) {
    console.error('No Chrome or Chromium found. Install Chrome or set CHROME_PATH.');
    process.exit(1);
  }
  const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setContent(renderHtml(), { waitUntil: 'networkidle0', timeout: 60000 });
    await page.evaluateHandle('document.fonts.ready');
    await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
    const pages = (fs.readFileSync(OUT, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`Wrote ${path.relative(root, OUT)} (${pages} page${pages === 1 ? '' : 's'})`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
