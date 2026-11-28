import { mkdirSync, rmSync, writeFileSync } from 'node:fs';

import { developerAddress, developerName, legalUpdated, supportEmail } from '../src/legal/contact.ts';
import { legalContent } from '../src/legal/legal-content.ts';

const publicEmail = process.env.EXPO_PUBLIC_SUPPORT_EMAIL?.trim() || supportEmail;
const address = process.env.EXPO_PUBLIC_DEVELOPER_ADDRESS?.trim() || developerAddress;
const publisher = process.env.EXPO_PUBLIC_DEVELOPER_NAME?.trim() || developerName;
const siteBase = (process.env.PUBLIC_SITE_BASE || '/one-more/').replace(/\/?$/, '/');
if (!publicEmail || !address || !publisher || publisher === 'ONE MORE') {
  throw new Error('Set the confirmed public support email, publisher name, and postal address before exporting.');
}

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const replaceValues = (text) => text
  .replaceAll('{email}', publicEmail)
  .replaceAll('{developer}', publisher)
  .replaceAll('{address}', address);
const linkify = (text) => escape(replaceValues(text)).replace(/\/(privacy|terms|support|delete-account|licenses)\b/g,
  (_path, slug) => `<a href="${siteBase}${slug}/">/${slug}</a>`);

function renderDoc(doc, locale) {
  const intro = `<p>${linkify(doc.intro)}</p>`;
  const sections = doc.sections.map((section) =>
    `<section><h2>${escape(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p>${linkify(paragraph)}</p>`).join('')}</section>`,
  ).join('');
  return `<article lang="${locale}"><h1>${escape(doc.title)}</h1>${intro}${sections}</article>`;
}

const slugs = { privacy: 'privacy', terms: 'terms', support: 'support', deletion: 'delete-account', licenses: 'licenses' };
const htmlPage = (kind) => {
  const english = legalContent[kind].en;
  const greek = legalContent[kind].el;
  const slug = slugs[kind];
  const title = `${english.title} — ONE MORE`;
  const contact = `<footer><h2>Contact</h2><p>${escape(publisher)}<br>${escape(address)}</p><p><a href="mailto:${escape(publicEmail)}">${escape(publicEmail)}</a></p><p>Last updated: ${legalUpdated}</p></footer>`;
  const navigation = Object.entries(slugs).map(([pageKind, pageSlug]) =>
    `<a href="${siteBase}${pageSlug}/"${pageKind === kind ? ' aria-current="page"' : ''}>${escape(legalContent[pageKind].en.title)}</a>`,
  ).join('');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow"><title>${escape(title)}</title><style>
:root{color-scheme:light;--ink:#18211b;--muted:#526259;--accent:#176b40;--line:#dce5de}*{box-sizing:border-box}body{margin:0;background:#f6f8f5;color:var(--ink);font:16px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}header,main{max-width:850px;margin:auto;padding:24px 20px}header{border-bottom:1px solid var(--line);background:white}header strong{font-size:18px;letter-spacing:.04em}nav{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px}a{color:var(--accent);text-underline-offset:3px}nav a{font-size:14px}main{padding-top:34px;padding-bottom:48px}article,details,footer{background:white;border:1px solid var(--line);border-radius:14px;padding:24px;margin-bottom:20px}h1{font-size:clamp(28px,5vw,38px);line-height:1.15;margin:0 0 18px}h2{font-size:21px;margin:26px 0 8px;line-height:1.3}p{margin:8px 0 14px;color:var(--muted)}details summary{color:var(--accent);font-weight:700;cursor:pointer;min-height:44px;display:flex;align-items:center}footer h2{margin-top:0}footer p{margin-bottom:4px}@media(max-width:560px){header,main{padding-left:14px;padding-right:14px}article,details,footer{padding:18px}}
</style></head><body><header><strong>ONE MORE</strong><nav aria-label="Legal and support pages">${navigation}</nav></header><main>${renderDoc(english, 'en')}<details><summary>Read in Greek — Ελληνικά</summary>${renderDoc(greek, 'el')}</details>${contact}</main></body></html>
`;
};

rmSync('public-pages', { recursive: true, force: true });
for (const kind of Object.keys(slugs)) {
  const slug = slugs[kind];
  mkdirSync(`public-pages/${slug}`, { recursive: true });
  writeFileSync(`public-pages/${slug}/index.html`, htmlPage(kind));
}
const pageLinks = Object.entries(slugs).map(([kind, slug]) =>
  `<li><a href="${siteBase}${slug}/">${escape(legalContent[kind].en.title)} / ${escape(legalContent[kind].el.title)}</a></li>`,
).join('');
writeFileSync(
  'public-pages/index.html',
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ONE MORE — Legal and Support</title><style>body{font:16px/1.6 system-ui,sans-serif;max-width:720px;margin:36px auto;padding:0 18px;color:#18211b}a{color:#176b40}li{margin:12px 0}</style></head><body><h1>ONE MORE</h1><h2>Legal and support pages / Νομικές πληροφορίες και υποστήριξη</h2><ul>${pageLinks}</ul><p>${escape(publisher)} · ${escape(address)} · <a href="mailto:${escape(publicEmail)}">${escape(publicEmail)}</a></p></body></html>\n`,
);
writeFileSync('public-pages/.nojekyll', '');
console.log('Generated bilingual public legal pages in public-pages/.');
