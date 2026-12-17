'use client';
import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Crumbs } from './Modern';
import ModernProductCard from './ModernProductCard';
import QuoteButton from './QuoteButton';

function Inner({ products, types, activeSlug, banner }) {
  const q = (useSearchParams().get('q') || '').trim().toLowerCase();
  const list = products.filter((p) => (!activeSlug || p.type === activeSlug) && (!q || `${p.name} ${p.type} ${p.brand || ''}`.toLowerCase().includes(q)));
  const activeName = types.find((t) => t.slug === activeSlug)?.name;
  const allOn = !activeSlug && !q;
  return (
    <div className="mod-wrap prod-layout">
      <aside className="prod-side">
        <nav aria-label="Product categories" className="catnav">
          <p className="catnav-h">Product Categories</p>
          <div>
            <Link href="/products/" aria-current={allOn} className={allOn ? 'on' : ''}><span>▦ All Products</span><em>{products.length}</em></Link>
            {types.map((t) => (
              <Link key={t.slug} href={`/${t.slug}/`} aria-current={activeSlug === t.slug} className={activeSlug === t.slug ? 'on' : ''}><span>▢ {t.name}</span><em>{t.count}</em></Link>
            ))}
          </div>
        </nav>
        <div className="custom-card">
          <h3>Need a custom solution?</h3>
          <p>Tell us your capacity and requirement and we will suggest the right machine.</p>
          <QuoteButton className="mbtn block">Send Enquiry →</QuoteButton>
        </div>
      </aside>
      <div className="prod-main">
        <nav aria-label="Product categories" className="chips">
          <Link href="/products/" className={allOn ? 'on' : ''}>All</Link>
          {types.map((t) => <Link key={t.slug} href={`/${t.slug}/`} className={activeSlug === t.slug ? 'on' : ''}>{t.name}</Link>)}
        </nav>
        <div className="prod-head">
          <h2>{q ? `Results for “${q}”` : activeName || 'All Products'}</h2>
          <p className="muted">{list.length === 0 ? (q ? 'No products match your search.' : 'No products to show yet.') : `Showing ${list.length} ${list.length === 1 ? 'product' : 'products'}`}</p>
        </div>
        {list.length === 0
          ? <p className="empty">No products match. <Link href="/products/">View all products</Link></p>
          : <div className="pgrid g3">{list.map((p) => <ModernProductCard key={p.id} p={p} />)}</div>}
      </div>
    </div>
  );
}

export default function ProductsExplorer(props) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
