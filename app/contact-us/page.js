import { site } from '../../site.config';
import EnquiryForm from '../../components/EnquiryForm';

export const metadata = {
  title: 'Contact Us',
  description: `Contact ${site.name} for brick making machine, brick mould, brick breaking machine and brick crusher enquiries. Call, email or send your requirement.`,
  alternates: { canonical: '/contact-us/' },
};

export default function ContactUs() {
  const tel = site.phone.replace(/[^+\d]/g, '');
  const wa = site.whatsapp.replace(/\D/g, '');
  const items = [
    { label: 'Call Us', value: site.phone, href: `tel:${tel}`, note: 'Mon – Sat, 9:00 AM – 6:00 PM' },
    { label: 'WhatsApp', value: site.whatsapp, href: `https://wa.me/${wa}`, note: 'Quick replies on WhatsApp' },
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, note: 'We reply within 24 hours' },
  ];

  return (
    <>
      <section className="hero page-hero">
        <div className="wrap">
          <h1>Contact Us</h1>
          <p>Looking for a brick making machine? Tell us your requirement and we will connect you with the right manufacturer.</p>
        </div>
      </section>

      <div className="wrap contact-grid">
        <div>
          <h2 className="sec" style={{ marginTop: 40 }}>Get in Touch</h2>
          <div className="contact-list">
            {items.map((i) => (
              <a key={i.label} href={i.href} className="card contact-item" {...(i.label === 'WhatsApp' ? { target: '_blank', rel: 'noopener' } : {})}>
                <span className="muted">{i.label}</span>
                <strong>{i.value}</strong>
                <span className="muted">{i.note}</span>
              </a>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 40 }}>
          <EnquiryForm title="Send Us Your Requirement" />
        </div>
      </div>
    </>
  );
}
