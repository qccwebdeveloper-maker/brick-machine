import Link from 'next/link';
import { site } from '../site.config';
import { getTypes, getProducts, getSellers } from '../lib/data';
import { companyOverview, bannerImage } from '../lib/about';
import { AccentTitle, SectionHead, Eyebrow } from '../components/Modern';
import ModernProductCard from '../components/ModernProductCard';
import QuoteButton from '../components/QuoteButton';

export const metadata = {
  title: { absolute: `${site.name} – Paver Block & Interlocking Tile Machines, Ghaziabad` },
  description: 'Paver block making machines, interlocking tile machines, vibrating tables, moulds and hardener from Janta Tiles Machinery, Ghaziabad. Send an enquiry for price and specifications.',
  alternates: { canonical: '/' },
};

export default function Home() {
  const s = getSellers()[0];
  const types = getTypes();
  const products = getProducts();
  const hero = bannerImage();
  const cats = types.slice(0, 6).map((t) => ({ ...t, img: getProducts(t.slug).find((p) => p.images[0])?.images[0] }));
  const featured = products.filter((p) => p.images[0]).slice(0, 8);
  const points = [
    s.gstin && `GST Registered – ${s.gstin}`,
    `${products.length} products across ${types.length} categories`,
    s.city && `Based in ${s.city}, ${s.state}`,
    'Free enquiry – get price & specifications',
  ].filter(Boolean);

  return (
    <>
      <section className="hero" aria-label="Highlights">
        {hero && <><img className="hero-img" src={hero} alt="" /><div className="hero-fade" /></>}
        <div className="mod-wrap hero-in">
          <div className="hero-copy">
            <h1><AccentTitle text="Paver Block & Interlocking Tile Making Machines" /></h1>
            <p>Manual and semi-automatic paver block, interlocking tile and vibrating table machines from {s.city}. Send your requirement and get the price directly.</p>
            <div className="hero-btns">
              <QuoteButton className="mbtn lg">Get a Quote →</QuoteButton>
              <Link href="/products/" className="mbtn ghost-light lg">View Products</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="msec">
        <div className="mod-wrap">
          <SectionHead eyebrow="Our product categories" title="Explore Our Machinery Categories" accent href="/products/" hrefLabel="View All Categories" />
          <ul className="catgrid">
            {cats.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}/`} className="catcard">
                  {c.img ? <img src={c.img} alt={c.name} loading="lazy" /> : <div className="noimg" />}
                  <span><b>{c.name}</b><i>→</i></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="msec surface">
        <div className="mod-wrap">
          <SectionHead title="Our Best-Selling Machines" href="/products/" hrefLabel="View All Products" />
          <div className="pgrid g4">{featured.map((p) => <ModernProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="why">
        <div className="mod-wrap why-in">
          <div>
            <Eyebrow light>Why choose us</Eyebrow>
            <h2>Who We Are</h2>
            <p>{companyOverview()}</p>
            <Link href="/about-us/" className="mbtn white">Learn More →</Link>
          </div>
          <ul className="why-points">
            {points.map((t) => <li key={t}><span>✓</span>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="cta">
        <div className="mod-wrap cta-in">
          <div>
            <h2>Planning a Paver Block Plant? Get a Free Quote</h2>
            <p>Share your capacity and requirements and our team will respond with the right machine and price.</p>
          </div>
          <QuoteButton className="mbtn lg">Get a Quote →</QuoteButton>
        </div>
      </section>
    </>
  );
}
