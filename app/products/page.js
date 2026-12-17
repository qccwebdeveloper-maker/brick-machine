import { site } from '../../site.config';
import { getTypes, getProducts } from '../../lib/data';
import { PageBanner } from '../../components/Modern';
import { bannerImage } from '../../lib/about';
import ProductsExplorer from '../../components/ProductsExplorer';

export const metadata = {
  title: 'Products & Catalogue',
  description: `Browse the full catalogue of paver block, interlocking tile and vibrating table machines from ${site.name}. View specs and send a free enquiry.`,
  alternates: { canonical: '/products/' },
};

export default function Products() {
  const products = getProducts();
  return (
    <>
      <PageBanner eyebrow="Our products" title="Our Machinery Products" subtitle={`Browse the full product range from ${site.name}.`}
        crumbs={[{ name: 'Products' }]} image={bannerImage()} />
      <ProductsExplorer products={products} types={getTypes()} />
    </>
  );
}
