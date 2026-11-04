import Link from 'next/link';
import SellerLogo from '../components/SellerLogo';
import { site } from '../site.config';
import { getTypes, getProducts, getSellers, sellerPath, sellerLocation, productPath } from '../lib/data';
import EnquiryForm from '../components/EnquiryForm';
import ProductCard from '../components/ProductCard';

const faqs = [
  { q: 'What types of brick making machines are available?', a: 'You can find manual, semi-automatic and fully automatic machines for clay, fly ash and concrete bricks and blocks, along with brick moulds, brick breaking machines and brick crushers.' },
  { q: 'How do I choose the right brick making machine?', a: 'Consider the type of brick, required production capacity per hour, available raw material, power supply, budget and the manufacturer\'s after-sales support.' },
  { q: 'How can I get the price of a machine?', a: 'Click "Request Callback" on any product or fill the enquiry form on this page. The manufacturer will contact you directly with the price and specifications.' },
  { q: 'Are the manufacturers verified?', a: 'We list manufacturers and suppliers with their company details and location so you can deal directly with the source. Always confirm specifications and terms before placing an order.' },
  { q: 'Is there any charge for using this website?', a: 'No. Browsing, comparing and sending enquiries is completely free for buyers.' },
  { q: 'Can I buy a machine for a small brick plant?', a: 'Yes. Many manufacturers offer compact and semi-automatic machines suitable for small and medium plants. Mention your capacity requirement in the enquiry.' },
  { q: 'Do manufacturers provide installation and training?', a: 'Many do. Ask the manufacturer about installation, operator training, spare parts and warranty when they contact you.' },
];

export const metadata = {
  title: { absolute: 'Brick Making Machine Manufacturers & Suppliers in India | Brick Machine Hub' },
  description: 'Compare brick making machine price and specifications from 150+ manufacturers. Brick making machines, moulds, breaking machines and crushers – send one enquiry, get quotes directly.',
  alternates: { canonical: '/' },
};

export default function Home() {
  const types = getTypes();
  const sellers = getSellers().filter((s) => s.phone || s.city).slice(0, 8);
  const featured = ['brick-making-machine', 'fly-ash-brick-making-machine', 'interlocking-brick-making-machine', 'brick-mold']
    .map((t) => getProducts(t).find((p) => p.images[0])).filter(Boolean);
  const topTypes = [...types].sort((a, b) => b.count - a.count).slice(0, 4);
  return (
    <>
      <section className="banner">
        <div className="wrap banner-grid">
          <div className="banner-copy">
            <h1>Brick Making Machine <em>Suppliers in India</em></h1>
            <p>Compare features, specifications and prices of brick making machines, moulds, breakers and crushers — then get quotes straight from the manufacturer.</p>
            <div className="hero-actions">
              <Link className="btn" href="/brick-making-machine/">View Catalogue</Link>
              <Link className="btn ghost" href="#enquiry-home">Get Best Price</Link>
            </div>
          </div>
          <div className="banner-photos">
            {featured.map((p) => (
              <Link key={p.id} href={productPath(p)}>
                <img src={p.images[0]} alt={p.name} />
                <span>{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap intro">
        <div className="intro-copy">
          <p>Looking to buy a brick making machine, brick mould, breaking machine or crusher? Compare prices and specifications from {getSellers().length}+ manufacturers and suppliers across India, and send one enquiry to get quotes directly.</p>
          <p>Brick making machines are widely used in the construction industry to produce clay, fly ash, cement and concrete bricks and blocks, from small manual units to fully automatic plants.</p>
          <ul className="ticks">
            <li>{getSellers().length}+ manufacturers and suppliers</li>
            <li>{types.reduce((n, t) => n + t.count, 0)}+ products with prices and specifications</li>
            <li>Free enquiries — no registration needed</li>
          </ul>
          <Link className="btn" href="#products">Browse Products</Link>
        </div>
        <div id="enquiry-home"><EnquiryForm /></div>
      </div>
      <div className="wrap">
        <h2 className="sec" id="products">Browse Products</h2>
        <div className="types">
          {types.map((t) => (
            <Link key={t.slug} href={`/${t.slug}/`} className="card">
              <strong>{t.name}</strong>
              <span className="muted">{t.count} products</span>
            </Link>
          ))}
        </div>
        {topTypes.map((t) => (
          <section key={t.slug}>
            <h2 className="sec">{t.name}<Link href={`/${t.slug}/`}>View All →</Link></h2>
            <div className="grid-cards">
              {getProducts(t.slug).slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </section>
        ))}
        <h2 className="sec">Companies<Link href="/manufacturers/">View All →</Link></h2>
        <div className="grid-cards">
          {sellers.map((s) => (
            <Link key={s.id} href={sellerPath(s)} className="card seller">
              <SellerLogo seller={s} />
              <div><strong>{s.companyName}</strong><div className="muted">{sellerLocation(s)}</div></div>
            </Link>
          ))}
        </div>

        <h2 className="sec">Frequently Asked Questions</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            }),
          }}
        />
      </div>
    </>
  );
}
