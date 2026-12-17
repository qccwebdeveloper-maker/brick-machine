'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Header navigation: current page in orange with an underline bar; "Products" opens a full-width mega menu. */
export default function ModernNav({ items, menu }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timer = useRef(null);
  const show = () => { clearTimeout(timer.current); setOpen(true); };
  const hide = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 140); };
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const active = (href) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href));

  return (
    <nav aria-label="Main" className="mnav">
      {items.map((it) => {
        const on = it.href === '/products/' ? pathname.startsWith('/products') || menu.some((g) => pathname.startsWith(g.href)) : active(it.href);
        if (it.id !== 'products') return <Link key={it.id} href={it.href} aria-current={on ? 'page' : undefined} className={`mlink${on ? ' on' : ''}`}>{it.label}</Link>;
        return (
          <div key={it.id} className="mnav-dd" onMouseEnter={show} onMouseLeave={hide} onFocus={show}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) hide(); }}
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
            <Link href={it.href} aria-haspopup="true" aria-expanded={open} aria-current={on ? 'page' : undefined} className={`mlink${on || open ? ' on' : ''}`}>
              {it.label}<i className={`caret${open ? ' up' : ''}`} />
            </Link>
            <div className={`mega${open ? ' open' : ''}`}>
              <div className="mod-wrap">
                <div className="mega-grid">
                  {menu.map((g) => (
                    <div key={g.href}>
                      <Link href={g.href} className="mega-h">{g.name}</Link>
                      <ul>{g.products.map((p) => <li key={p.href}><Link href={p.href}>{p.name}</Link></li>)}</ul>
                      <Link href={g.href} className="mega-all">View All Products</Link>
                    </div>
                  ))}
                </div>
                <Link href={it.href} className="mbtn">View All Categories</Link>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
