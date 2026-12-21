'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {parseMd, escapeAttr} = require('./render-lesson');
const site = path.resolve(__dirname, '../site');
const read = file => fs.readFileSync(file, 'utf8');

function slugFor(lesson) {
  const match = lesson.url.match(/\/tree\/main\/(\d+-[a-z0-9-]+)\/?$/i);
  if (!match) throw Error('Unsupported lesson URL ' + lesson.url);
  return match[1];
}

function buildLessons(phases, origin) {
  const template = read(path.join(__dirname, 'lesson.template.html'));
  const slugs = phases.flatMap(p => p.lessons.map(slugFor));
  const known = new Set(slugs);
  if (known.size !== slugs.length) throw Error('Duplicate lesson path');
  const pages = ['', 'catalog.html', 'prereqs.html', 'glossary.html'];
  for (const slug of slugs) {
    const dir = path.join(site, '..', slug);
    const source = read(path.join(dir, 'README.md'));
    const file = 'learn-' + slug + '.html';
    const url = origin + '/' + file;
    const heading = source.match(/^# +(.+)/m);
    if (!heading) throw Error('Missing heading in ' + slug);
    const title = escapeAttr(heading[1].trim() + ' | The Vibe Coding Handbook');
    const body = parseMd(source).replace(/href="(?:\.\.\/|https:\/\/github.com\/hacrex\/the-vibe-coding-handbook\/tree\/main\/)([\w-]+)\/?(?:README\.md)?(#[^"]*)?"/g,
      (link, id, hash) => known.has(id) ? 'href="learn-' + id + '.html' + (hash || '') + '"' : link);
    if (!body.includes('<h1')) throw Error('Missing rendered heading in ' + slug);
    const summary = source.split('\n').map(line => line.replace(/^>\s*/, '').trim())
      .find(line => line.length > 55 && !/^[#|!`]/.test(line)) || heading[1];
    const desc = escapeAttr(summary.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').slice(0, 160));
    const seo = [
      '<link rel="canonical" href="' + url + '">',
      '<meta name="description" content="' + desc + '">',
      '<meta property="og:type" content="article">',
      '<meta property="og:url" content="' + url + '">',
      '<meta property="og:title" content="' + title + '">',
      '<meta property="og:description" content="' + desc + '">'
    ].join('\n  ');
    let article = '<article class="lesson-article">' + body + '</article>';
    const checkpoint = JSON.parse(read(path.join(dir, 'checkpoint.json')));
    const {q, opts, answer, explain} = checkpoint;
    if (!q || !explain || !Array.isArray(opts) || opts.length < 2 || opts.length > 4 ||
        new Set(opts).size !== opts.length || !Number.isInteger(answer) || !opts[answer]) {
      throw Error('Invalid checkpoint for ' + slug);
    }
    const encoded = JSON.stringify(checkpoint).replace(/</g, '\\u003c');
    article += '<script type="application/json" id="checkpoint">' + encoded + '</script>';
    const quiz = path.join(dir, 'quiz.json');
    if (fs.existsSync(quiz)) {
      const data = JSON.stringify(JSON.parse(read(quiz))).replace(/</g, '\\u003c');
      article += '<script type="application/json" id="lessonQuizData">' + data + '</script>';
    }
    const panels = ['code', 'outputs'].filter(name => fs.existsSync(path.join(dir, name)));
    const attributes = panels.map(name => ' data-' + name).join('');
    const html = template.replace('<body ', '<body' + attributes + ' ').replace('{{slug}}', slug)
      .replace('{{minutes}}', Math.ceil(source.trim().split(/\s+/).length / 200))
      .replace('{{title}}', () => title)
      .replace('<!-- SEO -->', () => seo)
      .replace('<!-- ARTICLE -->', () => article);
    fs.writeFileSync(path.join(site, file), html);
    pages.push(file);
  }
  const entries = pages.map(file => '  <url><loc>' + origin + '/' + file + '</loc></url>');
  fs.writeFileSync(path.join(site, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, '</urlset>', ''
  ].join('\n'));
  console.log('Generated ' + slugs.length + ' static lessons');
}
module.exports = {buildLessons, slugFor};
