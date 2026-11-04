import types from '../data/types.json';
import products from '../data/products.json';
import sellers from '../data/sellers.json';

const sellerById = new Map(sellers.map((s) => [s.id, s]));

export const getTypes = () => types;
export const getType = (slug) => types.find((t) => t.slug === slug);
export const getSellers = () => sellers;
export const getSeller = (id) => sellerById.get(id);

export const productPath = (p) => `/${p.type}/${p.slug}-${p.code}/`;
export const sellerPath = (s) => `/manufacturers/${s.slug}-${s.id.slice(-8)}/`;

export const getProducts = (type) => (type ? products.filter((p) => p.type === type) : products);
export const getProductByParam = (type, param) =>
  products.find((p) => p.type === type && param.endsWith(`-${p.code}`));
export const getSellerByParam = (param) => sellers.find((s) => param.endsWith(`-${s.id.slice(-8)}`));
export const getSellerProducts = (id) => products.filter((p) => p.sellerId === id);

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
export function formatPrice(p) {
  if (!p.priceMin) return 'Request Quote';
  const unit = p.unit ? ` / ${p.unit}` : '';
  const range = p.priceMax && p.priceMax !== p.priceMin ? `₹${inr.format(p.priceMin)} – ₹${inr.format(p.priceMax)}` : `₹${inr.format(p.priceMin)}`;
  return range + unit;
}

export const humanize = (k) => k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export function specLine(p) {
  const s = p.specification || {};
  return Object.entries(s)
    .filter(([, v]) => typeof v === 'string' && v.length < 40)
    .slice(0, 3)
    .map(([k, v]) => `${humanize(k)}: ${v}`)
    .join(' · ');
}

export const sellerLocation = (s) => [s?.city, s?.state].filter(Boolean).join(', ');
