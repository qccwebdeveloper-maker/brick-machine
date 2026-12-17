import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '../../../site.config';
import { getTypes, getType, getProducts, getProductByParam, productPath, getSeller, formatPrice, humanize } from '../../../lib/data';
import { splitName } from '../../../lib/format';
import Breadcrumbs from '../../../components/Breadcrumbs';
import EnquiryForm from '../../../components/EnquiryForm';
import QuoteButton from '../../../components/QuoteButton';
import Gallery from '../../../components/Gallery';
import ProductTabs from '../../../components/ProductTabs';
import ModernProductCard from '../../../components/ModernProductCard';
import { SectionHead } from '../../../components/Modern';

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
    title: p.metaTitle || `${splitName(p.name).title}${seller?.city ? ` in ${seller.city}` : ''}`,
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
  const { title, parts } = splitName(p.name);
  const spec = Object.entries(p.specification || {}).filter(([, v]) => v !== null && v !== '' && typeof v !== 'object').map(([k, v]) => [humanize(k), String(v)]);
  const known = new Set(spec.map(([k]) => k.toLowerCase()));
  const nameSpecs = parts.filter((x) => x.label && !known.has(x.label.toLowerCase())).map((x) => [x.label, x.value]);
  const extra = [['Brand', p.brand], ['Model', p.modelNo], ['Minimum Order', p.moq ? `${p.moq} ${p.unit || ''}`.trim() : null], ['Warranty', p.warranty], ['Delivery & Installation', p.deliveryInstallation]].filter(([, v]) => v);
  const specs = [...extra, ...spec, ...nameSpecs];
  const keySpecs = specs.slice(0, 7);
  const summary = (p.description || '').replace(/\s+/g, ' ').trim();
  const similar = getProducts(type).filter((x) => x.id !== p.id && x.images.length).slice(0, 4);
  const highlights = [seller?.gstin && 'GST registered seller', seller?.city && `Based in ${seller.city}, ${seller.state}`, 'Free enquiry – quick response', 'Price & specifications on request'].filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name,
    image: p.images.map((i) => site.domain + i), description: p.description || undefined,
    brand: p.brand ? { '@type': 'Brand', name: p.brand } : undefined,
    offers: p.priceMin ? { '@type': 'Offer', priceCurrency: 'INR', price: p.priceMin, availability: 'https://schema.org/InStock', seller: seller ? { '@type': 'Organization', name: seller.companyName } : undefined } : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="crumbbar"><div className="mod-wrap"><Breadcrumbs items={[{ name: 'Products', href: '/products/' }, { name: t.name, href: `/${t.slug}/` }, { name: title }]} /></div></div>
      <div className="mod-wrap pd">
        <div className="pd-grid">
          <div className="pd-gal"><Gallery images={p.images} alt={p.name} /></div>
          <div className="pd-info">
            <h1>{title}</h1>
            {parts.length > 0 && <p className="pd-extras">{parts.map((x) => (x.label ? `${x.label}: ${x.value}` : x.value)).join(' · ')}</p>}
            <p className="pd-price">{p.priceMin ? formatPrice(p) : 'Price on request'}</p>
            {summary && <p className="pd-sum">{summary}</p>}
            <div className="pd-actions">
              <QuoteButton className="mbtn lg" product={p.name} productType={t.name}>Get a Quote →</QuoteButton>
              {seller?.phone && <a className="mbtn ghost lg" href={`tel:${seller.phone.replace(/[^+\d]/g, '')}`}>Call {seller.phone}</a>}
            </div>
            <div className="pd-two">
              {keySpecs.length > 0 && (
                <section className="mpanel">
                  <h3>Key Specifications</h3>
                  <table className="mtable"><tbody>{keySpecs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
                </section>
              )}
              <section className="mpanel alt">
                <h3>Why Choose This?</h3>
                <ul className="ticklist">{highlights.map((h) => <li key={h}><span>✓</span>{h}</li>)}</ul>
              </section>
            </div>
            <div id="enquiry" className="pd-form"><EnquiryForm title="Send Detailed Enquiry" product={p.name} productType={t.name} seller={seller?.companyName || ''} showQuantity /></div>
          </div>
          <div className="pd-tabs"><ProductTabs description={p.description} specs={specs} /></div>
        </div>

        {similar.length > 0 && (
          <section className="pd-similar">
            <SectionHead title="Similar Products" href={`/${t.slug}/`} hrefLabel="View All" />
            <div className="pgrid g4">{similar.map((x) => <ModernProductCard key={x.id} p={x} />)}</div>
          </section>
        )}
      </div>
    </>
  );
}
