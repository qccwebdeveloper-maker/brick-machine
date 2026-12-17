import Link from 'next/link';
import { site } from '../site.config';
import { Crumbs } from './Modern';

// items: [{ name, href? }] — last item is the current page.
export default function Breadcrumbs({ items, schema = true, light }) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(it.href ? { item: site.domain + it.href } : {}) })),
  };
  return (
    <>
      <Crumbs items={items} light={light} />
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </>
  );
}
