import pg from 'pg';

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL || 'postgresql://eb2bmart:password@localhost:5433/eb2bmart',
});
await client.connect();

const types = await client.query(
  `select pt.id, pt.name, pt.slug, sc.slug as sub_slug, mc.slug as main_slug,
          (select count(*) from products p where p."productTypeId" = pt.id and p.status = 'active' and p."deletedAt" is null) as active_products
   from product_types pt
   join sub_categories sc on sc.id = pt."subCategoryId"
   join main_categories mc on mc.id = sc."mainCategoryId"
   where pt.slug ~ 'brick'
   order by pt.slug`,
);
console.table(types.rows);
await client.end();
