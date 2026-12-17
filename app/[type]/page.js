import { notFound } from 'next/navigation';
import { site } from '../../site.config';
import { getTypes, getType, getProducts } from '../../lib/data';
import { PageBanner } from '../../components/Modern';
import { bannerImage } from '../../lib/about';
import ProductsExplorer from '../../components/ProductsExplorer';

export const dynamicParams = false;
export const generateStaticParams = () => getTypes().map((t) => ({ type: t.slug }));

export async function generateMetadata({ params }) {
  const t = getType((await params).type);
  if (!t) return {};
  return {
    title: `${t.name} – Price & Specifications`,
    description: `Browse ${t.count} ${t.name} listings with prices and specifications from ${site.name}. Send a free enquiry.`,
    alternates: { canonical: `/${t.slug}/` },
  };
}

export default async function TypePage({ params }) {
  const t = getType((await params).type);
  if (!t) notFound();
  const products = getProducts();
  return (
    <>
      <PageBanner eyebrow="Our products" title={t.name} subtitle={`${t.count} product${t.count > 1 ? 's' : ''} from ${site.name}.`}
        crumbs={[{ name: 'Products', href: '/products/' }, { name: t.name }]} image={bannerImage()} />
      <ProductsExplorer products={products} types={getTypes()} activeSlug={t.slug} />
    </>
  );
}
