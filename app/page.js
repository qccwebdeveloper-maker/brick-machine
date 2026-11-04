import Link from 'next/link';
import SellerLogo from '../components/SellerLogo';
import { site } from '../site.config';
import { getTypes, getProducts, getSellers, sellerPath, sellerLocation } from '../lib/data';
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
  return (
    <>
      <section className="hero">
        <div className="wrap grid">
          <div className="hero-copy">
            <span className="hero-badge">{getSellers().length}+ Verified Manufacturers</span>
            <h1>Brick Making Machine, Brick Mould, Breaking Machine &amp; Crusher <em>Manufacturers in India</em></h1>
            <p>Compare prices and specifications from {getSellers().length}+ manufacturers and suppliers across India. Send one enquiry and get quotes directly.</p>
            <div className="hero-actions">
              <a className="btn" href="#products">Browse Products</a>
              <Link className="btn ghost" href="/manufacturers/">View Manufacturers</Link>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <div className="wrap">
        <h2 className="sec">Brick Making Machine Manufacturers &amp; Suppliers in India</h2>
        <p className="muted" style={{ fontSize: '1rem', margin: 0 }}>
          Compare brick making machine price and specifications from {getSellers().length}+ verified manufacturers and get quotes with one enquiry.
        </p>

        <h2 className="sec" id="products">Browse Products</h2>
        <div className="types">
          {types.map((t) => (
            <Link key={t.slug} href={`/${t.slug}/`} className="card">
              <strong>{t.name}</strong>
              <span className="muted">{t.count} products</span>
            </Link>
          ))}
        </div>
        {types.map((t) => (
          <section key={t.slug}>
            <h2 className="sec">{t.name}<Link href={`/${t.slug}/`}>View All →</Link></h2>
            <div className="grid-cards">
              {getProducts(t.slug).slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </section>
        ))}
        <h2 className="sec">Manufacturers<Link href="/manufacturers/">View All →</Link></h2>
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
