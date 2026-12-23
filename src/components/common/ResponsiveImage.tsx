import type { ImgHTMLAttributes } from 'react';
import { getCardWebpSrc, getWebpSrc } from '../../data/webpManifest';

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  pictureClassName?: string;
  variant?: 'default' | 'card';
  mobileWebpSrc?: string;
}

/**
 * Renders progressive WebP `<source>` elements alongside the original PNG/JPG `<img>` fallback
 * when verified WebP counterparts exist in `WEBP_MANIFEST`.
 */
export function ResponsiveImage({
  src,
  pictureClassName = 'contents',
  variant = 'default',
  mobileWebpSrc,
  decoding = 'async',
  ...imgProps
}: ResponsiveImageProps) {
  const webpSrc = variant === 'card' ? getCardWebpSrc(src) : getWebpSrc(src);

  if (!webpSrc && !mobileWebpSrc) {
    return <img src={src} decoding={decoding} {...imgProps} />;
  }

  return (
    <picture className={pictureClassName}>
      {mobileWebpSrc && (
        <source media="(max-width: 767px)" srcSet={mobileWebpSrc} type="image/webp" />
      )}
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img src={src} decoding={decoding} {...imgProps} />
    </picture>
  );
}
