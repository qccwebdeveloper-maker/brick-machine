import { site } from '../../site.config';
import { getSellers } from '../../lib/data';
import { PageBanner } from '../../components/Modern';
import EnquiryForm from '../../components/EnquiryForm';
import { MapPinIcon, PhoneIcon, MailIcon, WhatsAppIcon } from '../../components/Icons';

export const metadata = {
  title: 'Contact Us',
  description: `Contact ${site.name}, Ghaziabad for paver block, interlocking tile and vibrating table machine enquiries. Call, WhatsApp or send your requirement.`,
  alternates: { canonical: '/contact-us/' },
};

export default function ContactUs() {
  const s = getSellers()[0];
  const tel = (s.phone || site.phone).replace(/[^+\d]/g, '');
  const rows = [
    { label: 'Address', icon: <MapPinIcon />, value: s.address },
    { label: 'Phone', icon: <PhoneIcon />, value: <a href={`tel:${tel}`}>{s.phone || site.phone}</a> },
    { label: 'WhatsApp', icon: <WhatsAppIcon />, value: <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener">{site.whatsapp}</a> },
    { label: 'Email', icon: <MailIcon />, value: <a href={`mailto:${site.email}`}>{site.email}</a> },
  ].filter((r) => r.value);
  const map = `https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`;
  return (
    <>
      <PageBanner eyebrow="Contact us" title="Get in Touch" subtitle={`Have a requirement? Our team at ${s.companyName} is here to assist you.`} crumbs={[{ name: 'Contact Us' }]} />
      <section className="msec">
        <div className="mod-wrap contact3">
          <div className="c3-info">
            {rows.map((r) => (
              <div key={r.label} className="c3-row">
                <span className="iconbadge">{r.icon}</span>
                <div><p className="c3-l">{r.label}</p><p className="c3-v">{r.value}</p></div>
              </div>
            ))}
          </div>
          <div className="c3-form">
            <h2>Send Us an Enquiry</h2>
            <p className="muted">Tell us what you need and the team will get back to you.</p>
            <EnquiryForm title="Your details" seller={s.companyName} />
          </div>
          <div className="c3-map">
            <iframe title={`${s.companyName} location`} src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="mbtn ghost sm" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`} target="_blank" rel="noopener">View on Google Maps →</a>
          </div>
        </div>
      </section>
    </>
  );
}
