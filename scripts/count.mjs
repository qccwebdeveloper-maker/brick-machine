import pg from 'pg';
const client = new pg.Client({ connectionString: process.env.DATABASE_URL || 'postgresql://eb2bmart:password@localhost:5433/eb2bmart' });
await client.connect();
const slugs = ['fly-ash-brick-making-machine','fully-automatic-brick-making-machine','manual-brick-making-machine','semi-automatic-brick-making-machine','automatic-brick-making-vehicle','brick-making-machine','cement-brick-making-machine','clay-brick-making-machine','clc-brick-making-machine','concrete-brick-making-machine','hollow-brick-machine','hydraulic-brick-making-machine','interlocking-brick-making-machine','rotary-brick-machine','rotary-fly-ash-brick-making-machine'];
const r = await client.query(
  `select pt.name, pt.slug, count(p.id) as products, count(distinct p."sellerId") as sellers,
          count(p.id) filter (where exists (select 1 from product_media m where m."productId"=p.id and m.type='image')) as with_images,
          count(p.id) filter (where p."priceMin" is not null) as with_price
   from product_types pt join sub_categories sc on sc.id = pt."subCategoryId" and sc.slug='building-construction-machines'
   left join products p on p."productTypeId"=pt.id and p.status='active' and p."deletedAt" is null
   where pt.slug = any($1) group by pt.name, pt.slug order by count(p.id) desc`, [slugs]);
console.table(r.rows);
const t = await client.query(
  `select count(*) as products, count(distinct p."sellerId") as sellers from products p join product_types pt on pt.id=p."productTypeId"
   where pt.slug = any($1) and p.status='active' and p."deletedAt" is null`, [slugs]);
console.log('TOTAL (15 new types):', t.rows[0]);
const t2 = await client.query(
  `select count(*) as products, count(distinct p."sellerId") as sellers from products p join product_types pt on pt.id=p."productTypeId"
   where pt.slug = any($1) and p.status='active' and p."deletedAt" is null`, [[...slugs,'brick-mold','brick-breaking-machine','brick-crusher']]);
console.log('TOTAL (all 18 incl. current 4 minus brick-making-machine overlap handled):', t2.rows[0]);
await client.end();
