export default function SearchBox({ className = '' }) {
  return (
    <form action="/products/" method="get" role="search" className={`msearch ${className}`}>
      <input type="search" name="q" maxLength={80} placeholder="Search products" aria-label="Search products" />
      <button type="submit" aria-label="Search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
      </button>
    </form>
  );
}
