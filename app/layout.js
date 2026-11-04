import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { site } from '../site.config';
import { getTypes } from '../lib/data';
import { PhoneIcon, MailIcon, WhatsAppIcon } from '../components/Icons';
import ScrollToTop from '../components/ScrollToTop';
import ProductsDropdown from '../components/ProductsDropdown';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--font' });

export const metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} – ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }) {
  const types = getTypes();
  return (
    <html lang="en" className={font.variable}>
      <body>
        <ScrollToTop />
        <header className="site">
          <div className="wrap">
            <Link className="brand" href="/" aria-label={site.name}>
              <img src="/logo.png" alt={site.name} width="640" height="218" />
            </Link>
            <nav>
              <Link href="/">Home</Link>
              <Link href="/brick-making-machine/">Brick Making Machines</Link>
              <ProductsDropdown types={types} />
              <Link href="/manufacturers/">Companies</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site">
          <div className="wrap cols">
            <div className="foot-brand">
              <Link href="/" aria-label={site.name}>
                <img className="foot-logo" src="/logo.png" alt={site.name} width="640" height="218" />
              </Link>
              <p>{site.tagline}.</p>
              <p>Compare prices, specifications and suppliers for brick making machines, brick moulds, breaking machines and crushers across India — and send one enquiry to get quotes directly from the manufacturer.</p>
            </div>
            <div className="foot-products"><h4>Products</h4>{types.map((t) => <div key={t.slug}><Link href={`/${t.slug}/`}>{t.name}</Link></div>)}</div>
            <div><h4>Company</h4><div><Link href="/about-us/">About Us</Link></div><div><Link href="/contact-us/">Contact Us</Link></div><div><Link href="/manufacturers/">Companies</Link></div></div>
            <div className="foot-contact">
              <h4>Contact</h4>
              <a className="fc-row" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>
                <span className="fc-ico"><PhoneIcon /></span>
                <span><small>Call us</small><b>{site.phone}</b></span>
              </a>
              <a className="fc-row" href={`mailto:${site.email}`}>
                <span className="fc-ico"><MailIcon /></span>
                <span><small>Email us</small><b>{site.email}</b></span>
              </a>
              <a className="fc-row" href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener">
                <span className="fc-ico wa"><WhatsAppIcon /></span>
                <span><small>WhatsApp Support</small><b>{site.whatsapp}</b></span>
              </a>
            </div>
          </div>
          <div className="wrap foot-bottom" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>This website is managed by <a href="https://eb2bmart.com" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 600 }}>eB2BMart</a></span>
          </div>
        </footer>
        <div className="cta-bar">
          <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>Call</a>
          <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`}>WhatsApp</a>
        </div>
      </body>
    </html>
  );
}
