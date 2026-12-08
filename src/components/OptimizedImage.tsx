import React from 'react';
import { OPTIMIZED_MEDIA_MAP } from '../data/optimizedMedia';

export interface OptimizedImageProps
  extends Omit<
    React.ImgHTMLAttributes<HTMLImageElement>,
    'src' | 'width' | 'height'
  > {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  preferLargestVariant?: boolean;
  fallbackWidth?: number;
  fallbackHeight?: number;
}

export function getOptimizedImageUrl(
  originalUrl: string,
  preferLargest = false,
): string {
  const entry = OPTIMIZED_MEDIA_MAP[originalUrl];
  if (!entry || entry.variants.length === 0) return originalUrl;
  return preferLargest
    ? entry.variants[entry.variants.length - 1].url
    : entry.variants[0].url;
}

export function OptimizedImage({
  src,
  alt,
  sizes,
  priority = false,
  preferLargestVariant = false,
  fallbackWidth,
  fallbackHeight,
  className,
  onError,
  ...rest
}: OptimizedImageProps) {
  const entry = OPTIMIZED_MEDIA_MAP[src];
  const width = entry?.width ?? fallbackWidth;
  const height = entry?.height ?? fallbackHeight;

  const webpSrcSet = entry?.variants.length
    ? preferLargestVariant
      ? `${entry.variants[entry.variants.length - 1].url} ${entry.variants[entry.variants.length - 1].w}w`
      : entry.variants.map((v) => `${v.url} ${v.w}w`).join(', ')
    : undefined;

  return (
    <picture className="contents">
      {webpSrcSet && (
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        referrerPolicy="no-referrer"
        onError={onError}
        className={className}
        {...rest}
      />
    </picture>
  );
}
