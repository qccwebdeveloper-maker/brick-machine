import { site } from '../site.config';
import { getTypes, getProducts, getSellers, productPath, sellerPath } from '../lib/data';

export const dynamic = 'force-static';

export default function sitemap() {
  const urls = ['/', '/about-us/', '/contact-us/', '/manufacturers/', ...getTypes().map((t) => `/${t.slug}/`), ...getProducts().map(productPath), ...getSellers().map(sellerPath)];
  return urls.map((u) => ({ url: site.domain + u }));
}
