import {useState} from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle = 'The Expert Gym',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[var(--eg-surface)] ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161514] via-[#1c1a18] to-[#0b0b0c] p-6 text-center"
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[var(--eg-brass-hairline)] font-display text-lg tracking-widest text-[var(--eg-brass)]">
            EG
          </div>
          <span className="eg-meta-label text-[var(--eg-muted)]">{fallbackTitle}</span>
        </div>
      )}
    </div>
  );
}
