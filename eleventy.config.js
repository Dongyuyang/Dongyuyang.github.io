import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const locales = JSON.parse(readFileSync('src/_data/locales.json', 'utf8'));
const externalWriting = JSON.parse(readFileSync('src/_data/externalWriting.json', 'utf8'));
const getLocale = code => locales.find(t => t.code === code) || locales[0];

function estimateMinutes(html = '') {
  const plain = String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const cjk = (plain.match(/[\u3040-\u30ff\u3400-\u9fff]/g) || []).length;
  const latinWords = plain.replace(/[\u3040-\u30ff\u3400-\u9fff]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(cjk / 420 + latinWords / 220));
}

function slugifyHeading(text, index) {
  const clean = String(text).replace(/<[^>]+>/g, '').trim();
  const ascii = clean.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return ascii ? `sec-${index + 1}-${ascii.slice(0, 28)}` : `sec-${index + 1}`;
}

export default function(eleventyConfig) {
  const assetVersion = createHash('sha256')
    .update(readFileSync('src/assets/style.css'))
    .update(readFileSync('src/assets/site.js'))
    .digest('hex')
    .slice(0, 12);

  eleventyConfig.addGlobalData('assetVersion', assetVersion);
  for (const path of ['papers', 'photo.jpg', 'test_pdfs']) eleventyConfig.addPassthroughCopy(path);
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });

  eleventyConfig.addFilter('getLocale', getLocale);
  eleventyConfig.addFilter('postsFor', (posts, code) => posts.filter(post => post.data.lang === code));

  eleventyConfig.addFilter('localPostsFor', (posts, code) => {
    return posts
      .filter(post => post.data.lang === code)
      .sort((a, b) => b.date - a.date)
      .map(post => ({
        isLocal: true,
        date: post.date,
        url: post.url,
        title: post.data.title,
        description: post.data.description,
        cover: post.data.socialImage || '',
        translationKey: post.data.translationKey,
        readingMinutes: estimateMinutes(post.templateContent || '')
      }));
  });

  eleventyConfig.addFilter('externalWritingFor', code => {
    const t = getLocale(code);
    return externalWriting
      .map(entry => {
        const date = new Date(`${entry.date}T00:00:00Z`);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== entry.date) {
          throw Error(`Invalid writing date: ${entry.url}`);
        }
        if (!t[entry.titleKey] || !t[entry.descriptionKey]) {
          throw Error(`Missing ${code} writing translation: ${entry.url}`);
        }
        return { ...entry, isLocal: false, date, title: t[entry.titleKey], description: t[entry.descriptionKey] };
      })
      .sort((a, b) => b.date - a.date || a.url.localeCompare(b.url));
  });

  eleventyConfig.addFilter('writingFor', (posts, code) => {
    const t = getLocale(code);
    const local = posts.filter(post => post.data.lang === code).map(post => ({
      isLocal: true,
      date: post.date,
      url: post.url,
      title: post.data.title,
      description: post.data.description,
      cover: post.data.socialImage || '',
      readingMinutes: estimateMinutes(post.templateContent || '')
    }));
    const external = externalWriting.map(entry => {
      const date = new Date(`${entry.date}T00:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== entry.date) {
        throw Error(`Invalid writing date: ${entry.url}`);
      }
      if (!t[entry.titleKey] || !t[entry.descriptionKey]) {
        throw Error(`Missing ${code} writing translation: ${entry.url}`);
      }
      return { ...entry, isLocal: false, date, title: t[entry.titleKey], description: t[entry.descriptionKey] };
    });
    return [...local, ...external].sort((a, b) => b.date - a.date || a.url.localeCompare(b.url));
  });

  eleventyConfig.addFilter('readingMinutes', html => estimateMinutes(html));

  eleventyConfig.addFilter('withHeadingIds', html => {
    let idx = 0;
    return String(html || '').replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
      const id = slugifyHeading(inner, idx++);
      return `<h2 id="${id}">${inner}</h2>`;
    });
  });

  eleventyConfig.addFilter('tocFromHtml', html => {
    const items = [];
    let idx = 0;
    for (const match of String(html || '').matchAll(/<h2>([\s\S]*?)<\/h2>/g)) {
      const text = match[1].replace(/<[^>]+>/g, '').trim();
      const id = slugifyHeading(match[1], idx++);
      if (text) items.push({ id, text, num: String(idx).padStart(2, '0') });
    }
    return items;
  });

  eleventyConfig.addFilter('relatedPosts', (posts, code, currentKey) => {
    return posts
      .filter(post => post.data.lang === code && post.data.translationKey !== currentKey)
      .sort((a, b) => b.date - a.date)
      .slice(0, 2)
      .map(post => ({
        url: post.url,
        title: post.data.title,
        description: post.data.description,
        date: post.date,
        cover: post.data.socialImage || '',
        readingMinutes: estimateMinutes(post.templateContent || '')
      }));
  });

  eleventyConfig.addFilter('highlightAuthor', authors => {
    const escaped = String(authors || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    return escaped.replace(/Yuyang Dong\*?/g, m => `<strong class="author-self">${m}</strong>`);
  });

  eleventyConfig.addFilter('eraBucket', year => {
    const y = Number(year);
    if (y >= 2024) return 'llm';
    if (y >= 2021) return 'data';
    return 'db';
  });

  eleventyConfig.addFilter('pageAlternates', (posts, pageKey, translationKey) => {
    if (pageKey === 'post') {
      return posts.filter(post => post.data.translationKey === translationKey).map(post => ({ ...getLocale(post.data.lang), url: post.url }));
    }
    const suffix = { home: '', blog: 'blog/', publications: 'publications/', notFound: '404.html' }[pageKey] || '';
    return locales.map(t => ({ ...t, url: t.prefix + suffix }));
  });

  eleventyConfig.addFilter('linkLabel', (label, code) => {
    const t = getLocale(code);
    return ({
      Paper: t.paper,
      Slide: t.slides,
      Slides: t.slides,
      Code: t.linkCode,
      'HF model': t.hfModel,
      'Github page': 'GitHub',
      'Demo Youtube': t.demoVideo,
      'Extended Version': t.extendedVersion
    })[label] || label;
  });

  eleventyConfig.addFilter('readableDate', (value, code = 'en') =>
    new Date(value).toLocaleDateString({ en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' }[code] || 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC'
    })
  );
  eleventyConfig.addFilter('isoDate', value => new Date(value).toISOString());
  eleventyConfig.addFilter('year', value => new Date(value).getUTCFullYear());
  eleventyConfig.addFilter('absoluteUrl', path => new URL(path, 'https://dongyuyang.github.io').href);
  eleventyConfig.addFilter('xmlEscape', value =>
    String(value || '').replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]))
  );

  eleventyConfig.addCollection('publishedPosts', api => {
    const posts = api.getFilteredByTag('posts').filter(item => !item.data.draft).sort((a, b) => b.date - a.date);
    const groups = new Map();
    for (const post of posts) {
      const { translationKey, lang } = post.data;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(translationKey || '') || !['en', 'ja', 'zh'].includes(lang)) {
        throw Error(`Published posts need a safe translationKey and en/ja/zh language: ${post.inputPath}`);
      }
      const group = groups.get(translationKey) || new Set();
      if (group.has(lang)) throw Error(`Duplicate ${lang} version: ${translationKey}`);
      group.add(lang);
      groups.set(translationKey, group);
    }
    for (const [key, languages] of groups) {
      if (languages.size !== 3) throw Error(`Publish all three translations together (en, ja, zh): ${key}`);
    }
    return posts;
  });

  return { dir: { input: 'src', output: '_site' }, markdownTemplateEngine: 'njk', htmlTemplateEngine: 'njk' };
}
