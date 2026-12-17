const KEEP_UPPER = new Set(['PVC', 'FRP', 'MS', 'GI', 'SS', 'UV', 'HDPE', 'LED', 'RCC', 'PU', 'CNC', 'AC', 'HP', 'KG']);

/** Seller titles are often SHOUTED: re-case all-caps words but keep acronyms. */
export const tidyCase = (text) =>
  text.replace(/[A-Za-z][A-Za-z]+/g, (w) => (w === w.toUpperCase() && w.length > 1 && !KEEP_UPPER.has(w) ? w[0] + w.slice(1).toLowerCase() : w));

/** "Paver Machine, Capacity: 1000 Blocks" -> { title, parts: [{label,value}] } */
export function splitName(name) {
  const [head = name, ...rest] = name.split(/\s*,\s*/).filter(Boolean);
  const parts = rest.map((pt) => {
    const i = pt.indexOf(':');
    return i > 0 ? { label: pt.slice(0, i).trim(), value: pt.slice(i + 1).trim() } : { label: null, value: pt };
  });
  return { title: tidyCase(head), parts };
}

const humanize = (k) => k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

/** Up to `max` short label/value pairs for a product card (spec entries first, then parts of the name). */
export function cardSpecs(p, max = 3) {
  const { title, parts } = splitName(p.name);
  const fromSpec = Object.entries(p.specification || {})
    .filter(([k, v]) => typeof v === 'string' && v && v.length <= 26 && k.length <= 22)
    .map(([k, v]) => ({ label: humanize(k), value: v }));
  const seen = new Set();
  return [...fromSpec, ...parts]
    .filter((s) => {
      if (!s.value || (s.label && s.label.length > 28) || s.value.toLowerCase() === title.toLowerCase()) return false;
      const key = (s.label || s.value).toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, max);
}
