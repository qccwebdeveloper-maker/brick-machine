import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '../../../site.config';
import SellerLogo from '../../../components/SellerLogo';
import { getTypes, getType, getProducts, getProductByParam, productPath, getSeller, sellerPath, sellerLocation, formatPrice, humanize } from '../../../lib/data';
import Breadcrumbs from '../../../components/Breadcrumbs';
import EnquiryForm from '../../../components/EnquiryForm';
import Gallery from '../../../components/Gallery';
import ProductCard from '../../../components/ProductCard';

export const dynamicParams = false;
export const generateStaticParams = () =>
  getProducts().map((p) => ({ type: p.type, product: `${p.slug}-${p.code}` }));

export async function generateMetadata({ params }) {
  const { type, product } = await params;
  const p = getProductByParam(type, product);
  if (!p) return {};
  const seller = getSeller(p.sellerId);
  const desc = (p.metaDescription || p.description || `${p.name} from ${seller?.companyName}`).replace(/\s+/g, ' ').slice(0, 160);
  return {
    title: p.metaTitle || `${p.name}${seller?.city ? ` in ${seller.city}` : ''}`,
    description: desc,
    alternates: { canonical: productPath(p) },
    openGraph: { images: p.images[0] ? [p.images[0]] : [] },
  };
}

export default async function ProductPage({ params }) {
  const { type, product } = await params;
  const p = getProductByParam(type, product);
  if (!p) notFound();
  const t = getType(type);
  const seller = getSeller(p.sellerId);
  const spec = Object.entries(p.specification || {}).filter(([, v]) => v !== null && v !== '' && typeof v !== 'object');
  const extra = [['Brand', p.brand], ['Model', p.modelNo], ['Minimum Order', p.moq ? `${p.moq} ${p.unit || ''}` : null], ['Warranty', p.warranty], ['Delivery & Installation', p.deliveryInstallation]].filter(([, v]) => v);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    image: p.images.map((i) => site.domain + i),
    description: p.description || undefined,
    brand: p.brand ? { '@type': 'Brand', name: p.brand } : undefined,
    offers: p.priceMin ? { '@type': 'Offer', priceCurrency: 'INR', price: p.priceMin, availability: 'https://schema.org/InStock', seller: seller ? { '@type': 'Organization', name: seller.companyName } : undefined } : undefined,
  };

  const keySpec = [...extra, ...spec.map(([k, v]) => [humanize(k), String(v)])].slice(0, 8);
  const similar = getProducts(type).filter((x) => x.id !== p.id && x.images.length).slice(0, 4);
  const crumbs = <Breadcrumbs items={[{ name: t.name, href: `/${t.slug}/` }, { name: p.name }]} />;

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {crumbs}
      <div className="detail">
        <Gallery images={p.images} alt={p.name} />
        <div>
          <h1 style={{ marginTop: 0 }}>{p.name}</h1>
          <div className="price" style={{ fontSize: '1.6rem' }}>{formatPrice(p)}</div>
          {seller && (
            <div className="seller-line">
              Seller: <Link href={sellerPath(seller)}>{seller.companyName}</Link>
              {sellerLocation(seller) && <span className="muted"> · {sellerLocation(seller)}</span>}
            </div>
          )}
          {keySpec.length > 0 && (
            <ul className="keyspec">{keySpec.map(([k, v]) => <li key={k}><span>{k}</span><span>{v}</span></li>)}</ul>
          )}
          <div className="muted">MOQ: {p.moq || 1}{p.unit ? ` ${p.unit}` : ''}</div>
          <div className="buy-row">
            <a className="btn" href="#enquiry">Send Enquiry</a>
            {seller?.phone && <a className="btn alt" href={`tel:${seller.phone}`}>Call {seller.phone}</a>}
          </div>
        </div>
      </div>

      <div className="pd-layout">
      <div className="pd-main">

      {(spec.length > 0 || extra.length > 0) && (
        <>
          <h2 className="sec">Specifications</h2>
          <div className="card">
            <table className="spec"><tbody>
              {extra.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}
              {spec.map(([k, v]) => <tr key={k}><td>{humanize(k)}</td><td>{String(v)}</td></tr>)}
            </tbody></table>
          </div>
        </>
      )}

      {p.description && (<><h2 className="sec">Description</h2><p style={{ whiteSpace: 'pre-line' }}>{p.description}</p><a className="btn" href="#enquiry">Send Enquiry</a></>)}

      {seller && (
        <>
          <h2 className="sec">About the Seller</h2>
          <div className="card seller">
            <SellerLogo seller={seller} />
            <div>
              <Link href={sellerPath(seller)}><strong>{seller.companyName}</strong></Link>
              <div className="muted">{sellerLocation(seller)}</div>
              {seller.overview && <p className="muted" style={{ margin: '6px 0 0' }}>{seller.overview.slice(0, 220)}{seller.overview.length > 220 ? '…' : ''}</p>}
            </div>
          </div>
        </>
      )}

</div>      <aside className="pd-aside" id="enquiry">        <EnquiryForm title="Send Detailed Enquiry" product={p.name} productType={t.name} seller={seller?.companyName || ''} showQuantity />      </aside>      </div>
      {similar.length > 0 && (
        <>
          <h2 className="sec">Similar Products<Link href={`/${t.slug}/`}>View All →</Link></h2>
          <div className="grid-cards">{similar.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </>
      )}
      <Breadcrumbs items={[{ name: t.name, href: `/${t.slug}/` }, { name: p.name }]} schema={false} />
    </div>
  );
}
