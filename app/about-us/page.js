import Link from 'next/link';
import { site } from '../../site.config';
import { getTypes, getProducts, getSellers } from '../../lib/data';

export const metadata = {
  title: 'About Us',
  description: `About ${site.name} – a trusted marketplace to compare brick making machines, moulds, breakers and crushers from verified Indian manufacturers.`,
};

const steps = [
  { n: '1', title: 'Browse & compare', text: 'Explore machines by category, check key specifications and compare options from different manufacturers.' },
  { n: '2', title: 'Send your requirement', text: 'Request a callback or send an enquiry for the machine you like – it takes less than a minute.' },
  { n: '3', title: 'Get the best offer', text: 'The manufacturer contacts you directly with price, capacity and delivery details.' },
];

const values = [
  { title: 'Verified manufacturers', text: 'We list genuine manufacturers and suppliers so you deal directly with the source.' },
  { title: 'Transparent details', text: 'Clear specifications, photos and location of every supplier before you enquire.' },
  { title: 'Free for buyers', text: 'No registration or fee to browse, compare and contact manufacturers.' },
  { title: 'Pan-India reach', text: 'Manufacturers from Gujarat, Telangana, Tamil Nadu, Haryana, Uttar Pradesh and more.' },
];

export default function AboutUs() {
  const types = getTypes();
  const stats = [
    { value: getSellers().length, label: 'Manufacturers' },
    { value: getProducts().length, label: 'Machines Listed' },
    { value: types.length, label: 'Product Categories' },
  ];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>About {site.name}</h1>
          <p style={{ maxWidth: 680, margin: 0, fontSize: '1.05rem' }}>
            {site.name} helps brick makers, builders and entrepreneurs find the right machine – quickly, and directly from verified manufacturers.
          </p>
        </div>
      </section>

      <div className="wrap">
        <div className="about-stats">
          {stats.map((s) => (
            <div key={s.label} className="card"><strong>{s.value}+</strong><span>{s.label}</span></div>
          ))}
        </div>

        <h2 className="sec">Who We Are</h2>
        <div className="card about-text">
          <p>
            {site.name} is an online platform that brings India&apos;s brick machinery manufacturers and buyers together.
            Whether you are starting a new brick plant or upgrading an existing one, finding a reliable machine supplier
            should not be hard – so we put brick making machines, brick moulds, brick breaking machines and brick crushers
            in one place, with the details you need to decide.
          </p>
          <p>
            Our goal is simple: save your time, reduce the guesswork and connect you straight to the manufacturer
            who can supply what you need.
          </p>
        </div>

        <h2 className="sec">What You Can Find</h2>
        <div className="types">
          {types.map((t) => (
            <Link key={t.slug} href={`/${t.slug}/`} className="card">
              <strong>{t.name}</strong>
              <span className="muted">View machines →</span>
            </Link>
          ))}
        </div>

        <h2 className="sec">How It Works</h2>
        <div className="about-grid">
          {steps.map((s) => (
            <div key={s.n} className="card">
              <span className="about-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>
            </div>
          ))}
        </div>

        <h2 className="sec">Why {site.name}</h2>
        <div className="about-grid">
          {values.map((v) => (
            <div key={v.title} className="card">
              <h3>{v.title}</h3>
              <p className="muted">{v.text}</p>
            </div>
          ))}
        </div>

        <div className="about-cta">
          <div>
            <h2>Looking for a brick machine?</h2>
            <p>Tell us what you need and get a callback from the right manufacturer.</p>
          </div>
          <div className="actions">
            <a className="btn" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>Call {site.phone}</a>
            <Link className="btn alt" href="/manufacturers/">View Manufacturers</Link>
          </div>
        </div>
      </div>
    </>
  );
}
