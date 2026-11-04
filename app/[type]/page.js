import { notFound } from 'next/navigation';
import { site } from '../../site.config';
import { getTypes, getType, getProducts } from '../../lib/data';
import ProductCard from '../../components/ProductCard';
import EnquiryForm from '../../components/EnquiryForm';
import Breadcrumbs from '../../components/Breadcrumbs';

export const dynamicParams = false;
export const generateStaticParams = () => getTypes().map((t) => ({ type: t.slug }));

export async function generateMetadata({ params }) {
  const t = getType((await params).type);
  if (!t) return {};
  return {
    title: `${t.name} – Price, Manufacturers & Suppliers`,
    description: `Browse ${t.count} ${t.name} listings with prices and specifications from verified manufacturers in India. Get quotes on ${site.name}.`,
  };
}

export default async function TypePage({ params }) {
  const t = getType((await params).type);
  if (!t) notFound();
  const products = getProducts(t.slug);
  return (
    <div className="wrap">
      <Breadcrumbs items={[{ name: t.name }]} />
      <h1>{t.name}</h1>
      <p className="muted">{products.length} products from verified manufacturers and suppliers.</p>
      <div className="grid-cards">{products.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      <h2 className="sec">Can’t find what you need?</h2>
      <div style={{ maxWidth: 480 }}><EnquiryForm title={`Enquire about ${t.name}`} product={t.name} productType={t.name} /></div>
    </div>
  );
}
