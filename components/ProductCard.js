import Link from 'next/link';
import { productPath, formatPrice, specLine, getSeller, sellerLocation } from '../lib/data';

export default function ProductCard({ p }) {
  const seller = getSeller(p.sellerId);
  const spec = specLine(p);
  return (
    <div className="card pcard">
      <Link href={productPath(p)}>
        {p.images[0]
          ? <img className="img" src={p.images[0]} alt={p.name} loading="lazy" />
          : <div className="img" />}
      </Link>
      <div className="body">
        <h3><Link href={productPath(p)}>{p.name}</Link></h3>
        <div className="price">{formatPrice(p)}</div>
        {spec && <div className="muted">{spec}</div>}
        {seller && <div className="muted"><strong>{seller.companyName}</strong>{sellerLocation(seller) && ` · ${sellerLocation(seller)}`}</div>}
        <div className="actions">
          <Link className="btn sm" href={productPath(p) + '#enquiry'}>Request Callback</Link>
          <Link className="btn sm alt" href={productPath(p)}>More Details</Link>
        </div>
      </div>
    </div>
  );
}
