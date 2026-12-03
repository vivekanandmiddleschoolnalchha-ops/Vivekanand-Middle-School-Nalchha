import { useState } from 'react';

interface SchoolImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  isAvatar?: boolean;
}

export function SchoolImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  isAvatar = false,
}: SchoolImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-light-surface-variant text-light-primary select-none ${className}`}
      >
        <span
          className={`material-symbols-outlined ${isAvatar ? 'text-title-lg' : 'text-headline-lg'}`}
          aria-hidden="true"
        >
          school
        </span>
        {!isAvatar && fallbackLabel && (
          <span className="mt-2 px-3 text-center font-body text-body-sm text-light-on-surface-variant">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
