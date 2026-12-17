import Link from 'next/link';
import { productPath, formatPrice, getType } from '../lib/data';
import { splitName, cardSpecs } from '../lib/format';
import QuoteButton from './QuoteButton';

export default function ModernProductCard({ p }) {
  const { title } = splitName(p.name);
  const specs = cardSpecs(p, 3);
  const href = productPath(p);
  const typeName = getType(p.type)?.name;
  return (
    <article className="pcard">
      <Link href={href} className="pcard-img" aria-label={p.name} tabIndex={-1}>
        {p.images[0] ? <img src={p.images[0]} alt={p.name} loading="lazy" /> : <div className="noimg">No image</div>}
        {typeName && <span className="pcard-tag">{typeName}</span>}
        {p.images.length > 1 && <span className="pcard-count">▣ {p.images.length}</span>}
      </Link>
      <div className="pcard-body">
        <h3><Link href={href}>{title}</Link></h3>
        {specs.length > 0 && (
          <dl className="specpanel">{specs.map((s, i) => <div key={i}>{s.label && <dt>{s.label}</dt>}<dd title={s.value}>{s.value}</dd></div>)}</dl>
        )}
        <div className="pcard-foot">
          <p className="pcard-price">{p.priceMin ? formatPrice(p) : 'Price on request'}</p>
          <div className="pcard-btns">
            <Link href={href} className="mbtn ghost sm">View Details</Link>
            <QuoteButton className="mbtn sm" product={p.name} productType={typeName}>Enquire →</QuoteButton>
          </div>
        </div>
      </div>
    </article>
  );
}
