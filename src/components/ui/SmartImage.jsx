import { useEffect, useRef, useState } from 'react';

/**
 * Image wrapper that:
 *  - shimmers while loading
 *  - fades the image in once decoded
 *  - swaps to a designed gradient + SVG fallback if the URL fails,
 *    so a broken-image icon can never appear.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  eager = false,
  fallbackLabel,
  ...rest
}) {
  const [status, setStatus] = useState('loading');
  const imgRef = useRef(null);

  useEffect(() => {
    setStatus('loading');
    const node = imgRef.current;
    if (node && node.complete) {
      setStatus(node.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, [src]);

  const label = fallbackLabel || alt || 'KL Properties';

  return (
    <span className={`smart-img smart-img--${status} ${className}`.trim()}>
      {src && status !== 'error' && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className={`smart-img__el ${imgClassName}`.trim()}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          {...rest}
        />
      )}

      {status === 'loading' && <span className="smart-img__shimmer" aria-hidden="true" />}

      {status === 'error' && (
        <span className="smart-img__fallback" aria-hidden="true">
          <svg viewBox="0 0 96 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M8 56V30l16-11 16 11v26"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M40 56V18L62 7l22 11v38"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M52 26h6M52 34h6M52 42h6M66 26h6M66 34h6M66 42h6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M20 38h8v8h-8zM15 56h24" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M4 56h88" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <circle cx="78" cy="10" r="5" fill="currentColor" opacity="0.7" />
          </svg>
          <span className="smart-img__fallback-text">{label}</span>
        </span>
      )}
    </span>
  );
}
