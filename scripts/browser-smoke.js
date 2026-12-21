#!/usr/bin/env node
'use strict';

const assert = require('assert');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..', 'site');
const mime = { '.css': 'text/css', '.js': 'text/javascript', '.html': 'text/html', '.xml': 'application/xml', '.txt': 'text/plain' };

function safePath(urlPath) {
  const pathname = decodeURIComponent(urlPath.split('?')[0]);
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
  const resolved = path.resolve(ROOT, relative);
  assert(resolved.startsWith(ROOT + path.sep), `path escapes site root: ${urlPath}`);
  return resolved;
}

const server = http.createServer((req, res) => {
  try {
    let file = safePath(req.url || '/');
    const aliases = { '/glossary': 'glossary.html', '/catalog': 'catalog.html', '/path': 'prereqs.html', '/roadmap': 'prereqs.html', '/lesson': 'lesson.html' };
    if (!fs.existsSync(file) && aliases[req.url]) file = path.join(ROOT, aliases[req.url]);
    if (!fs.existsSync(file)) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
    res.end(fs.readFileSync(file));
  } catch (error) { res.writeHead(500); res.end(error.message); }
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:') ? route.continue() : route.abort());
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#phasesGrid .toc-row');
    assert(/The Vibe Coding Handbook/i.test(await page.title()), 'homepage title missing');

    const initialTheme = await page.locator('html').getAttribute('data-theme');
    await page.locator('#themeToggle').click();
    const toggledTheme = await page.locator('html').getAttribute('data-theme');
    assert.notStrictEqual(initialTheme, toggledTheme, 'theme toggle did not change theme');

    const search = page.locator('#tocSearch, input[type="search"]').first();
    if (await search.count()) {
      await search.fill('security');
      assert(await page.locator('#phasesGrid .toc-row').count() > 0, 'search removed all matching results');
    }

    await page.goto(`http://127.0.0.1:${port}/catalog.html`, { waitUntil: 'networkidle' });
    assert(await page.locator('body').innerText().then(text => /catalog|lesson|search/i.test(text)), 'catalog did not render expected content');

    await page.goto(`http://127.0.0.1:${port}/lesson.html?path=00-introduction`, { waitUntil: 'networkidle' });
    assert(page.url().endsWith('/learn-00-introduction.html'));
    assert.match(await page.locator('.lesson-article h1').first().innerText(), /Introduction/i);
    assert(await page.locator('.lesson-article p').count() > 0);
    assert(await page.locator('#quizContainer').count());
    const checkpoint = JSON.parse(await page.locator('#checkpoint').textContent());
    const choices = page.locator('#quizContainer button.quiz-option');
    await choices.nth((checkpoint.answer + 1) % checkpoint.opts.length).click();
    assert(await page.locator('#quiz-explain-0').isVisible());
    assert(!await page.evaluate(() => window.AIFSProgress.isLessonComplete('00-introduction')));
    await page.reload();
    await choices.nth(checkpoint.answer).click();
    assert(await page.evaluate(() => window.AIFSProgress.isLessonComplete('00-introduction')));
    assert.deepStrictEqual(errors, []);
    const plain = await browser.newPage({javaScriptEnabled: false});
    await plain.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:') ? route.continue() : route.abort());
    await plain.goto('http://127.0.0.1:' + port + '/learn-00-introduction.html');
    assert.match(await plain.locator('.lesson-article h1').first().innerText(), /Introduction/i);
    console.log('Browser smoke tests passed for homepage, theme toggle, search, catalog, and lesson routes.');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => {
  console.error(`Browser smoke test failed: ${error.message}`);
  server.close();
  process.exit(1);
});
