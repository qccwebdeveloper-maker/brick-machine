'use client';
import { useEffect, useState } from 'react';
import EnquiryForm from './EnquiryForm';

/** Button that opens the enquiry form in a dialog (optionally pre-filled for one product). */
export default function QuoteButton({ children = 'Get a Quote', className = 'btn', product = '', productType = '', seller = '', title }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{children}</button>
      {open && (
        <div className="dialog-bg" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="dialog-x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
            <EnquiryForm title={title || (product ? 'Enquire about this product' : 'Send Your Requirement')} product={product} productType={productType} seller={seller} showQuantity={!!product} />
          </div>
        </div>
      )}
    </>
  );
}
