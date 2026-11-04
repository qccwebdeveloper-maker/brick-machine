import pg from 'pg';

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL || 'postgresql://eb2bmart:password@localhost:5433/eb2bmart',
});
await client.connect();

for (const t of ['seller_contacts', 'addresses', 'product_media', 'sellers', 'seller_profiles']) {
  const r = await client.query(
    `select column_name, data_type from information_schema.columns where table_name = $1 order by ordinal_position`,
    [t],
  );
  console.log(t, r.rows.map((x) => x.column_name).join(', '));
}

const s = await client.query(
  `select p.name, p.specification, p."priceMin", p."priceMax", p.unit, p.moq, p."videoUrl",
          (select json_agg(m.url order by m."sortOrder") from product_media m where m."productId" = p.id) as media
   from products p where p."productTypeId" = '1693abf2-eec4-4a69-9967-6a3fe92173b5' and p.status = 'active' and p."deletedAt" is null limit 2`,
);
console.log(JSON.stringify(s.rows, null, 1));
await client.end();
