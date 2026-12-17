'use client';
import { useState } from 'react';

export default function Gallery({ images, alt }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="gal-main noimg">No image</div>;
  const step = (d) => setI((n) => (n + d + images.length) % images.length);
  return (
    <div className="gallery">
      <div className="gal-main">
        <img src={images[i]} alt={alt} />
        {images.length > 1 && (
          <>
            <button type="button" className="gal-arrow l" onClick={() => step(-1)} aria-label="Previous image">‹</button>
            <button type="button" className="gal-arrow r" onClick={() => step(1)} aria-label="Next image">›</button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <ul className="gal-thumbs">
          {images.slice(0, 5).map((src, k) => (
            <li key={src}><button type="button" onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} aria-current={k === i}><img src={src} alt="" /></button></li>
          ))}
        </ul>
      )}
    </div>
  );
}
