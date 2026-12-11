import React from 'react';

export default function DeferredVideo({ src, className = '' }) {
  return (
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className={className}
    />
  );
}
