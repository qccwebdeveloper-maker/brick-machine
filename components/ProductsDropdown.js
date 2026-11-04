'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function ProductsDropdown({ types }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      className={`dd${open ? ' open' : ''}`}
      ref={ref}
      onMouseEnter={() => {
        clearTimeout(timer.current);
        if (window.matchMedia('(hover: hover)').matches) setOpen(true);
      }}
      onMouseLeave={() => {
        if (!window.matchMedia('(hover: hover)').matches) return;
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(false), 350);
      }}
    >
      <button type="button" className="dd-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Products <i className="caret" />
      </button>
      <div className="dd-menu" onClick={(e) => {
        if (e.target.closest('a')) { clearTimeout(timer.current); setOpen(false); }
      }}>
        {types.map((t) => <Link key={t.slug} href={`/${t.slug}/`}>{t.name}</Link>)}
      </div>
    </div>
  );
}
