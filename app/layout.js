import Link from 'next/link';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import { site } from '../site.config';
import { getTypes, getProducts, getSellers, productPath } from '../lib/data';
import { MapPinIcon, MailIcon, PhoneIcon } from '../components/Icons';
import ScrollToTop from '../components/ScrollToTop';
import ModernNav from '../components/ModernNav';
import SearchBox from '../components/SearchBox';
import QuoteButton from '../components/QuoteButton';
import { companyOverview } from '../lib/about';

const heading = Poppins({ subsets: ['latin'], weight: ['500', '600', '700', '800'], display: 'swap', variable: '--font-heading' });
const body = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} – ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }) {
  const s = getSellers()[0];
  const types = getTypes();
  const nav = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'products', label: 'Products', href: '/products/' },
    { id: 'about', label: 'About Us', href: '/about-us/' },
    { id: 'contact', label: 'Contact Us', href: '/contact-us/' },
  ];
  const menu = types.slice(0, 8).map((t) => ({
    name: t.name, href: `/${t.slug}/`,
    products: getProducts(t.slug).slice(0, 5).map((p) => ({ name: p.name.split(',')[0], href: productPath(p) })),
  }));
  const tel = (s.phone || site.phone).replace(/[^+\d]/g, '');
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <ScrollToTop />
        <header className="mhead">
          <div className="mod-wrap mhead-in">
            <Link href="/" className="brand" aria-label={site.name}>
              <img src="/logo.png" alt="" width="1355" height="622" />
              <span className="brand-sep" aria-hidden />
              <span className="brand-name">{s.companyName}</span>
            </Link>
            <div className="mhead-mid"><ModernNav items={nav} menu={menu} /></div>
            <div className="mhead-end">
              <SearchBox className="hide-sm" />
              <QuoteButton className="mbtn">Get a Quote →</QuoteButton>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mfoot">
          <div className="mod-wrap mfoot-grid">
            <div>
              <Link href="/" className="brand dark" aria-label={site.name}>
                <img src="/logo.png" alt="" width="1355" height="622" />
                <span className="brand-sep" aria-hidden />
                <span className="brand-name">{s.companyName}</span>
              </Link>
              <p className="mfoot-about">{companyOverview()}</p>
            </div>
            <nav aria-label="Footer">
              <p className="mfoot-h">Quick Links</p>
              {nav.map((n) => <Link key={n.id} href={n.href}>{n.label}</Link>)}
            </nav>
            <nav aria-label="Product categories">
              <p className="mfoot-h">Our Products</p>
              {types.slice(0, 6).map((t) => <Link key={t.slug} href={`/${t.slug}/`}>{t.name}</Link>)}
            </nav>
            <div>
              <p className="mfoot-h">Contact Us</p>
              <ul className="mfoot-contact">
                {s.address && <li><MapPinIcon /><span>{s.address}</span></li>}
                {s.phone && <li><PhoneIcon /><a href={`tel:${tel}`}>{s.phone}</a></li>}
                <li><MailIcon /><Link href="/contact-us/">Send an enquiry</Link></li>
              </ul>
            </div>
          </div>
          <div className="mfoot-bar"><div className="mod-wrap mfoot-bar-in">
            <p>© Copyright <strong>{s.companyName}</strong>. All Rights Reserved</p>
            <p>Developed And Managed By <a href="https://eb2bmart.com" target="_blank" rel="noopener"><strong>eB2BMart.com</strong></a></p>
            <a className="mfoot-managed" href="https://eb2bmart.com" target="_blank" rel="noopener" aria-label="eB2BMart">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/eb2bmart-logo.png" alt="eB2BMart" height="56" />
            </a>
          </div></div>
        </footer>
        <div className="cta-bar">
          <a href={`tel:${tel}`}>Call</a>
          <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`}>WhatsApp</a>
        </div>
      </body>
    </html>
  );
}
