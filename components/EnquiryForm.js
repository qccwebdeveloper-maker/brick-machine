'use client';
import { useState } from 'react';
import { site } from '../site.config';

const STATES = ['Andhra Pradesh','Bihar','Chhattisgarh','Delhi','Gujarat','Haryana','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','Uttarakhand','West Bengal','Other'];

export default function EnquiryForm({ product = '', productType = '', seller = '', title = 'Send Your Requirement', showQuantity = false }) {
  const [status, setStatus] = useState('idle');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // honeypot
    data.set('page', window.location.href);
    setStatus('sending');
    try {
      if (site.sheetUrl) {
        // Apps Script doesn't send CORS headers; no-cors still delivers the POST.
        await fetch(site.sheetUrl, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
      }
      form.reset();
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
    {status === 'done' && (
      <div className="modal-bg" onClick={() => setStatus('idle')}>
        <div className="modal card" onClick={(e) => e.stopPropagation()}>
          <h2 style={{ marginTop: 0 }}>Thank you!</h2>
          <p>We have received your enquiry and will contact you shortly.</p>
          <button className="btn" onClick={() => setStatus('idle')}>Close</button>
        </div>
      </div>
    )}
    <form className="form card" onSubmit={onSubmit}>
      <strong>{title}</strong>
      <input type="hidden" name="product" value={product} />
      <input type="hidden" name="productType" value={productType} />
      <input type="hidden" name="seller" value={seller} />
      {product && <div className="muted">Product: {product}</div>}
      {showQuantity && <input name="quantity" placeholder="Quantity required" />}
      <input name="name" placeholder="Your name" required />
      <input name="phone" type="tel" placeholder="Mobile number" required pattern="[0-9+\- ]{8,15}" />
      <input name="email" type="email" placeholder="Email (optional)" />
      <select name="state" defaultValue="">
        <option value="" disabled>Select state</option>
        {STATES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <textarea name="message" rows={3} placeholder="Your requirement (capacity, quantity, etc.)" />
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" />
      <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Submit Enquiry'}</button>
      {status === 'error' && <span className="muted">Something went wrong. Please try again.</span>}
    </form>
    </>
  );
}
