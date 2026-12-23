import type { ImgHTMLAttributes } from 'react';
import { getWebpSrc } from '../../data/webpManifest';

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  pictureClassName?: string;
}

/**
 * Renders a progressive WebP `<source>` alongside the original PNG/JPG `<img>` fallback
 * when a verified WebP counterpart exists in `WEBP_MANIFEST`.
 */
export function ResponsiveImage({
  src,
  pictureClassName = 'contents',
  decoding = 'async',
  ...imgProps
}: ResponsiveImageProps) {
  const webpSrc = getWebpSrc(src);

  if (!webpSrc) {
    return <img src={src} decoding={decoding} {...imgProps} />;
  }

  return (
    <picture className={pictureClassName}>
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} decoding={decoding} {...imgProps} />
    </picture>
  );
}
