import fs from 'node:fs';
import path from 'node:path';
import { CAKES_CATALOG } from '../src/data/cakesData.js';

const SITE_ORIGIN = 'https://lanycakes.co.ke';
const OUT_PATH = path.resolve(process.cwd(), 'public', 'google-merchant-feed.xml');

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toAbsoluteUrl(relOrAbs = '') {
  if (!relOrAbs) return `${SITE_ORIGIN}/images/lany/birthday-cakes.webp`;
  if (relOrAbs.startsWith('http://') || relOrAbs.startsWith('https://')) return relOrAbs;
  return `${SITE_ORIGIN}${relOrAbs.startsWith('/') ? relOrAbs : `/${relOrAbs}`}`;
}

const itemsXml = CAKES_CATALOG.map((cake) => {
  const slug = cake.slug || cake.id;
  const link = `${SITE_ORIGIN}/cake/${slug}`;
  const mainImage = toAbsoluteUrl(cake.image);
  const extraImages = (Array.isArray(cake.gallery) ? cake.gallery : [])
    .map(toAbsoluteUrl)
    .filter((img) => img && img !== mainImage)
    .slice(0, 3)
    .map((img) => `      <g:additional_image_link>${escapeXml(img)}</g:additional_image_link>`)
    .join('\n');

  const priceNum = Number(cake.price) > 0 ? Number(cake.price).toFixed(2) : '2500.00';
  const title = escapeXml((cake.name || 'Custom Cake').slice(0, 150));
  const desc = escapeXml((cake.description || cake.shortDesc || cake.name || '').slice(0, 4500));

  return `    <item>
      <g:id>${escapeXml(cake.id)}</g:id>
      <g:title>${title}</g:title>
      <g:description>${desc}</g:description>
      <g:link>${escapeXml(link)}</g:link>
      <g:image_link>${escapeXml(mainImage)}</g:image_link>
${extraImages ? `${extraImages}\n` : ''}      <g:availability>in_stock</g:availability>
      <g:price>${priceNum} KES</g:price>
      <g:condition>new</g:condition>
      <g:brand>Lany Cake Shop</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>Food, Beverages &amp; Tobacco &gt; Food Items &gt; Bakery</g:google_product_category>
      <g:product_type>${escapeXml(cake.categoryName || 'Celebration Cakes')}</g:product_type>
      <g:shipping>
        <g:country>KE</g:country>
        <g:service>Nairobi &amp; Ruiru Same-Day Delivery</g:service>
        <g:price>300.00 KES</g:price>
      </g:shipping>
    </item>`;
}).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Lany Cake Shop - Nairobi &amp; Ruiru Cakes</title>
    <link>${SITE_ORIGIN}</link>
    <description>Freshly baked birthday cakes, bento cakes, graduation cakes, and cupcakes delivered across Nairobi, Ruiru, and Kiambu.</description>
${itemsXml}
  </channel>
</rss>
`;

fs.writeFileSync(OUT_PATH, xml, 'utf8');
console.log(`[Merchant Feed] Generated ${CAKES_CATALOG.length} products -> ${OUT_PATH}`);
