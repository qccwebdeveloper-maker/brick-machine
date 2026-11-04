// One-off, read-only export of selected eb2bmart product types into local JSON + images.
// Usage: DATABASE_URL=... node scripts/export.mjs
import pg from 'pg';
import fs from 'node:fs/promises';
import path from 'node:path';

const TYPE_SLUGS = [
  'brick-making-machine', 'fly-ash-brick-making-machine', 'fully-automatic-brick-making-machine',
  'manual-brick-making-machine', 'semi-automatic-brick-making-machine', 'automatic-brick-making-vehicle',
  'cement-brick-making-machine', 'clay-brick-making-machine', 'clc-brick-making-machine',
  'concrete-brick-making-machine', 'hollow-brick-machine', 'hydraulic-brick-making-machine',
  'interlocking-brick-making-machine', 'rotary-brick-machine', 'rotary-fly-ash-brick-making-machine',
  'brick-mold', 'brick-breaking-machine', 'brick-crusher',
];
const SUB_SLUG = 'building-construction-machines';

const DATA_DIR = path.resolve('data');
const IMG_DIR = path.resolve('public/img');

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL || 'postgresql://eb2bmart:password@localhost:5433/eb2bmart',
});
await client.connect();

const typesRes = await client.query(
  `select pt.id, pt.name, pt.slug, pt."imageUrl"
   from product_types pt join sub_categories sc on sc.id = pt."subCategoryId"
   where pt.slug = any($1) and sc.slug = $2 and pt.active`,
  [TYPE_SLUGS, SUB_SLUG],
);
const types = TYPE_SLUGS.map((s) => typesRes.rows.find((t) => t.slug === s)).filter(Boolean);
const typeIds = types.map((t) => t.id);

const productsRes = await client.query(
  `select p.id, p.name, p.slug, p."productTypeId", p.description, p."priceMin", p."priceMax", p.moq, p.unit,
          p.brand, p."modelNo", p.specification, p."videoUrl", p.warranty, p."deliveryInstallation",
          p."metaTitle", p."metaDescription", p."metaKeywords", p."sellerId", p."createdAt",
          coalesce((select json_agg(m.url order by m."sortOrder") from product_media m
                    where m."productId" = p.id and m.type = 'image'), '[]') as images
   from products p
   where p."productTypeId" = any($1) and p.status = 'active' and p."deletedAt" is null
   order by p."qualityScore" desc, p."createdAt" desc`,
  [typeIds],
);

const sellerIds = [...new Set(productsRes.rows.map((p) => p.sellerId))];
const sellersRes = await client.query(
  `select sp.id, sp."companyName", sp.slug, sp."logoUrl", sp."companyOverview",
          sp."businessProfile", sp."yearEstablished", sp."certificationTags", sp."workingHours",
          sp."numberOfEmployees", sp."businessType",
          sc.phone, sc."altPhone", sc.email, sc.website,
          a.line1, a.line2, a.pincode, ci.name as city, coalesce(st.name, cst.name) as state, u.phone as user_phone
   from seller_profiles sp
   left join users u on u.id = sp."userId"
   left join seller_contacts sc on sc."sellerId" = sp.id
   left join addresses a on a.id = sp."addressId"
   left join geography ci on ci.id = a."cityId"
   left join geography cst on cst.id = ci."parentId"
   left join geography st on st.id = a."stateId"
   where sp.id = any($1) and sp."deletedAt" is null`,
  [sellerIds],
).catch(async (e) => {
  console.error('seller query failed:', e.message);
  throw e;
});
await client.end();

// --- images: download to public/img, rewrite URLs to local paths ---
await fs.mkdir(path.join(IMG_DIR, 'products'), { recursive: true });
await fs.mkdir(path.join(IMG_DIR, 'sellers'), { recursive: true });
await fs.mkdir(DATA_DIR, { recursive: true });

async function download(url, destRel) {
  if (!url) return null;
  const dest = path.join(IMG_DIR, destRel);
  try {
    await fs.access(dest);
    return `/img/${destRel.replace(/\\/g, '/')}`;
  } catch {}
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
    return `/img/${destRel.replace(/\\/g, '/')}`;
  } catch (e) {
    console.warn(`skip image ${url}: ${e.message}`);
    return null;
  }
}

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const k = i++;
        out[k] = await fn(items[k], k);
      }
    }),
  );
  return out;
}

const typeById = new Map(types.map((t) => [t.id, t]));
const sellerBySlugId = new Map();

const sellers = await pool(sellersRes.rows, 8, async (s) => {
  const ext = path.extname(new URL(s.logoUrl || 'http://x/x.webp').pathname) || '.webp';
  const logo = await download(s.logoUrl, `sellers/${s.id}${ext}`);
  return {
    id: s.id,
    slug: s.slug,
    companyName: s.companyName,
    logo,
    overview: s.companyOverview || s.businessProfile || null,
    yearEstablished: s.yearEstablished,
    certifications: s.certificationTags || [],
    workingHours: s.workingHours,
    employees: s.numberOfEmployees,
    businessType: s.businessType || [],
    phone: s.phone || s.user_phone || null,
    altPhone: s.altPhone,
    email: s.email,
    website: s.website,
    address: [s.line1, s.line2].filter(Boolean).join(', ') || null,
    pincode: s.pincode,
    city: s.city,
    state: s.state,
  };
});
const sellerIdSet = new Set(sellers.map((s) => s.id));

const products = await pool(productsRes.rows, 8, async (p) => {
  const images = (
    await Promise.all(
      p.images.slice(0, 6).map((u, i) => {
        const ext = path.extname(new URL(u).pathname) || '.webp';
        return download(u, `products/${p.id}-${i}${ext}`);
      }),
    )
  ).filter(Boolean);
  return {
    id: p.id,
    code: p.id.slice(-8),
    name: p.name,
    slug: p.slug,
    type: typeById.get(p.productTypeId).slug,
    description: p.description,
    priceMin: p.priceMin ? Number(p.priceMin) : null,
    priceMax: p.priceMax ? Number(p.priceMax) : null,
    moq: p.moq,
    unit: p.unit,
    brand: p.brand,
    modelNo: p.modelNo,
    specification: p.specification,
    videoUrl: p.videoUrl,
    warranty: p.warranty,
    deliveryInstallation: p.deliveryInstallation,
    metaTitle: p.metaTitle,
    metaDescription: p.metaDescription,
    metaKeywords: p.metaKeywords,
    sellerId: p.sellerId,
    images,
  };
});

const cleanProducts = products.filter((p) => sellerIdSet.has(p.sellerId));

const typesOut = types.map((t) => ({
  slug: t.slug,
  name: t.name,
  count: cleanProducts.filter((p) => p.type === t.slug).length,
}));

await fs.writeFile(path.join(DATA_DIR, 'types.json'), JSON.stringify(typesOut, null, 2));
await fs.writeFile(path.join(DATA_DIR, 'products.json'), JSON.stringify(cleanProducts, null, 2));
await fs.writeFile(path.join(DATA_DIR, 'sellers.json'), JSON.stringify(sellers, null, 2));
console.log({ types: typesOut, products: cleanProducts.length, dropped: products.length - cleanProducts.length, sellers: sellers.length });
