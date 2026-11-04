import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import SellerLogo from '../../components/SellerLogo';
import { getSellers, getSellerProducts, sellerPath, sellerLocation } from '../../lib/data';

export const metadata = { title: 'Brick Machine Manufacturers & Suppliers', description: 'Verified manufacturers and suppliers of brick making machines, moulds, breakers and crushers in India.' };

export default function Manufacturers() {
  const sellers = getSellers().slice().sort((a, b) => a.companyName.localeCompare(b.companyName));
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ name: 'Companies' }]} />
      <h1>Companies – Manufacturers & Suppliers</h1>
      <div className="grid-cards">
        {sellers.map((s) => (
          <Link key={s.id} href={sellerPath(s)} className="card seller">
            <SellerLogo seller={s} />
            <div><strong>{s.companyName}</strong><div className="muted">{sellerLocation(s)} · {getSellerProducts(s.id).length} products</div></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
