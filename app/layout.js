import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { site } from '../site.config';
import { getTypes } from '../lib/data';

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
        <header className="site">
          <div className="wrap">
            <Link className="brand" href="/">{site.name}</Link>
            <nav>
              <div className="dd">
                <span className="dd-btn">Products ▾</span>
                <div className="dd-menu">
                  {types.map((t) => <Link key={t.slug} href={`/${t.slug}/`}>{t.name}</Link>)}
                </div>
              </div>
              <Link href="/manufacturers/">Manufacturers</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site">
          <div className="wrap cols">
            <div><h4>{site.name}</h4><p>{site.tagline}</p></div>
            <div className="foot-products"><h4>Products</h4>{types.map((t) => <div key={t.slug}><Link href={`/${t.slug}/`}>{t.name}</Link></div>)}</div>
            <div><h4>Company</h4><div><Link href="/about-us/">About Us</Link></div><div><Link href="/contact-us/">Contact Us</Link></div><div><Link href="/manufacturers/">Manufacturers</Link></div></div>
            <div><h4>Contact</h4><div>{site.phone}</div><div>{site.email}</div></div>
          </div>
          <div className="wrap" style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>This website is managed by <a href="https://eb2bmart.com" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 600 }}>eB2BMart</a></span>
          </div>
        </footer>
        <div className="cta-bar">
          <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>Call</a>
          <a href={`https://wa.me/${site.phone.replace(/\D/g, '')}`}>WhatsApp</a>
        </div>
      </body>
    </html>
  );
}
