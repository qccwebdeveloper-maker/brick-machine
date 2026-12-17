'use client';
import { useState } from 'react';

export default function ProductTabs({ description, specs }) {
  const tabs = [...(description ? [{ id: 'overview', label: 'Overview' }] : []), ...(specs.length ? [{ id: 'specs', label: 'Specifications' }] : [])];
  const [tab, setTab] = useState(tabs[0]?.id);
  if (!tabs.length) return null;
  return (
    <section className="ptabs">
      <div role="tablist" aria-label="Product information" className="ptabs-list">
        {tabs.map((t) => <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>
      <div role="tabpanel" className="ptabs-panel">
        {tab === 'overview' && <div><h3>Product Overview</h3><p className="prose">{description}</p></div>}
        {tab === 'specs' && <div className="spectable"><table className="mtable"><tbody>{specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>}
      </div>
    </section>
  );
}
