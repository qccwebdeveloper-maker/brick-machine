import Link from 'next/link';

/** Headline with its last word(s) in the accent colour. */
export function AccentTitle({ text, accent = 'accent' }) {
  const w = text.trim().split(/\s+/);
  const k = w.length >= 4 ? 2 : w.length >= 2 ? 1 : 0;
  if (!k) return text;
  return <>{w.slice(0, w.length - k).join(' ')} <span className={accent}>{w.slice(w.length - k).join(' ')}</span></>;
}

export const Eyebrow = ({ children, light }) => <p className={`eyebrow${light ? ' light' : ''}`}>{children}</p>;

export function SectionHead({ eyebrow, title, accent, sub, href, hrefLabel }) {
  return (
    <div className="shead">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2>{accent ? <AccentTitle text={title} accent="prim" /> : title}</h2>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {href && <Link href={href} className="shead-link">{hrefLabel} →</Link>}
    </div>
  );
}

export function Crumbs({ items, light }) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  return (
    <nav aria-label="Breadcrumb"><ol className={`crumbs${light ? ' light' : ''}`}>
      {all.map((c, i) => (
        <li key={i}>{i > 0 && <span className="sep">›</span>}{c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page" className="cur">{c.name}</span>}</li>
      ))}
    </ol></nav>
  );
}

/** Navy page banner with the seller's photo fading in from the right, breadcrumb strip underneath. */
export function PageBanner({ eyebrow, title, subtitle, crumbs, image }) {
  return (
    <>
      <section className="pbanner">
        {image && <><img className="pbanner-img" src={image} alt="" /><div className="pbanner-fade" /></>}
        <div className="mod-wrap pbanner-in">
          {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </section>
      <div className="crumbbar"><div className="mod-wrap"><Crumbs items={crumbs} /></div></div>
    </>
  );
}
