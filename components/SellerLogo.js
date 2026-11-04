import fs from 'fs';
import path from 'path';

// Placeholder logo files in /public are tiny (<1 KB); real logos are larger.
function isRealLogo(logo) {
  if (!logo) return false;
  try {
    return fs.statSync(path.join(process.cwd(), 'public', logo)).size > 1000;
  } catch {
    return false;
  }
}

const COLORS = ['#14365d', '#1f6f5c', '#8a3b12', '#5b3a8c', '#9b2c4a', '#1d5f8a', '#6b5b0f', '#2f4858'];

function initials(name) {
  const words = name.replace(/[^a-zA-Z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const skip = new Set(['private', 'pvt', 'ltd', 'limited', 'and', 'the']);
  const main = words.filter((w) => !skip.has(w.toLowerCase()));
  return (main.length ? main : words).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

export default function SellerLogo({ seller }) {
  if (isRealLogo(seller.logo)) return <img src={seller.logo} alt={seller.companyName} />;
  const name = seller.companyName || '';
  const color = COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
  return <span className="logo-fallback" style={{ background: color }} aria-label={name}>{initials(name)}</span>;
}
