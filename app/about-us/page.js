import { site } from '../../site.config';
import { getTypes, getProducts, getSellers } from '../../lib/data';
import { companyOverview, bannerImage } from '../../lib/about';
import { PageBanner } from '../../components/Modern';

export const metadata = {
  title: 'About Us',
  description: `About ${site.name}, Ghaziabad – supplier of paver block, interlocking tile and vibrating table machinery.`,
  alternates: { canonical: '/about-us/' },
};

export default function AboutUs() {
  const s = getSellers()[0];
  const products = getProducts();
  const img = bannerImage();
  const stats = [
    { value: products.length, label: 'Products' },
    { value: getTypes().length, label: 'Categories' },
    s.city && { value: s.city, label: 'Location' },
    s.gstin && { value: 'Yes', label: 'GST Registered' },
  ].filter(Boolean);
  return (
    <>
      <PageBanner eyebrow="About us" title={`About ${s.companyName}`} subtitle="Paver block, interlocking tile and vibrating table machinery from Ghaziabad." crumbs={[{ name: 'About Us' }]} image={img} />
      <section className="msec">
        <div className={`mod-wrap about-grid2${img ? ' has-img' : ''}`}>
          {img && <img className="about-photo" src={img} alt={s.companyName} />}
          <div>
            <h2 className="about-h">About Us</h2>
            <p className="prose">{companyOverview()}</p>
            <ul className="about-stats2">
              {stats.map((st) => <li key={st.label}><strong>{st.value}</strong><span>{st.label}</span></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
