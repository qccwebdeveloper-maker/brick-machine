import Link from 'next/link';
import { site } from '../site.config';

// items: [{ name, href? }] — the last item is the current page (no link).
export default function Breadcrumbs({ items, schema = true }) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.href ? { item: site.domain + it.href } : {}),
    })),
  };
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {all.map((it, i) => (
        <span key={i}>
          {it.href ? <Link href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          {i < all.length - 1 && <span className="sep"> › </span>}
        </span>
      ))}
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </nav>
  );
}
