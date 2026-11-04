import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSellers, getSellerByParam, getSellerProducts, getType, sellerPath, sellerLocation } from '../../../lib/data';
import ProductCard from '../../../components/ProductCard';
import SellerLogo from '../../../components/SellerLogo';
import EnquiryForm from '../../../components/EnquiryForm';
import Breadcrumbs from '../../../components/Breadcrumbs';

export const dynamicParams = false;
export const generateStaticParams = () => getSellers().map((s) => ({ seller: sellerPath(s).split('/')[2] }));

export async function generateMetadata({ params }) {
  const s = getSellerByParam((await params).seller);
  if (!s) return {};
  return {
    title: `${s.companyName}${s.city ? ` – ${s.city}` : ''}`,
    description: (s.overview || `${s.companyName} – manufacturer and supplier of brick machinery.`).replace(/\s+/g, ' ').slice(0, 160),
    alternates: { canonical: sellerPath(s) },
  };
}

export default async function SellerPage({ params }) {
  const s = getSellerByParam((await params).seller);
  if (!s) notFound();
  const products = getSellerProducts(s.id);
  const loc = sellerLocation(s);
  const cats = [...new Set(products.map((p) => p.type))].map((slug) => ({
    slug,
    name: getType(slug)?.name || slug,
    count: products.filter((p) => p.type === slug).length,
  }));
  const rows = [['Location', loc], ['Established', s.yearEstablished], ['Employees', s.employees], ['Working hours', s.workingHours], ['Business type', s.businessType.join(', ')], ['Certifications', s.certifications.join(', ')], ['Phone', s.phone], ['Email', s.email], ['Website', s.website], ['Address', s.address]].filter(([, v]) => v);
  const about = s.overview
    || `${s.companyName}${loc ? ` is based in ${loc} and` : ''} supplies ${cats.length ? cats.map((c) => c.name.toLowerCase()).join(', ') : 'brick machinery'} to customers across India. Send an enquiry to get the price, specifications and delivery details directly from the manufacturer.`;

  return (
    <div className="wrap">
      <Breadcrumbs items={[{ name: 'Companies', href: '/manufacturers/' }, { name: s.companyName }]} />
      <div className="detail">
        <div className="sp-main">
          <div className="card sp-head">
            <SellerLogo seller={s} />
            <div>
              <h1>{s.companyName}</h1>
              {loc && <div className="muted">{loc}</div>}
              <div className="sp-badges">
                <span>{products.length} Products</span>
                {cats.length > 0 && <span>{cats.length} Categories</span>}
                {s.yearEstablished && <span>Since {s.yearEstablished}</span>}
              </div>
            </div>
          </div>

          <h2 className="sp-h">About {s.companyName}</h2>
          <p style={{ whiteSpace: 'pre-line', margin: 0 }}>{about}</p>

          {cats.length > 0 && (
            <>
              <h2 className="sp-h">Products Offered</h2>
              <div className="sp-chips">
                {cats.map((c) => <Link key={c.slug} href={`/${c.slug}/`}>{c.name} <span>{c.count}</span></Link>)}
              </div>
            </>
          )}

          {rows.length > 0 && (
            <>
              <h2 className="sp-h">Company Details</h2>
              <div className="card"><table className="spec"><tbody>{rows.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table></div>
            </>
          )}
        </div>
        <div className="sp-aside">
          <EnquiryForm title={`Contact ${s.companyName}`} seller={s.companyName} />
        </div>
      </div>
      <h2 className="sec">Products ({products.length})</h2>
      <div className="grid-cards">{products.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </div>
  );
}
