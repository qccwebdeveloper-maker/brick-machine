'use client';
import { useState } from 'react';

export default function Gallery({ images, alt }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="card">No image</div>;
  return (
    <div className="gallery">
      <img className="main" src={images[i]} alt={alt} />
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, k) => (
            <img key={src} src={src} alt={`${alt} thumbnail ${k + 1}`} onClick={() => setI(k)} style={{ cursor: 'pointer', outline: k === i ? '2px solid var(--cta)' : 'none' }} />
          ))}
        </div>
      )}
    </div>
  );
}
