import { site } from '../site.config';
import { getTypes, getProducts, productPath } from '../lib/data';

export const dynamic = 'force-static';

export default function sitemap() {
  const urls = ['/', '/about-us/', '/contact-us/', '/products/', ...getTypes().map((t) => `/${t.slug}/`), ...getProducts().map(productPath)];
  return urls.map((u) => ({ url: site.domain + u }));
}
