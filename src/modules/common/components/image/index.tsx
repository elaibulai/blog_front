// components/ui/Image.tsx
import type { Maybe, UploadFile } from '@/type/gpl/graphql';

interface Props {
  image?: Maybe<UploadFile>,
  sizes?: string;
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'auto' | 'high' | 'low';
  className?: string;
}

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || '';

const fullUrl = (url?: string | null): string => {
  if (!url) return '';
  return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
};

const formatSrcset = (
  formats?: UploadFile['formats'] | null,
  url?: string | null,
  width?: number | null
): string => {
  if (!formats) return '';

  const entries = Object.entries(formats)
    .filter(([_, value]) => value?.url)
    .map(([_, value]) => ({
      url: fullUrl(value?.url),
      width: value?.width,
    }))
    .filter((item) => item.url && item.width)
    .sort((a, b) => (a.width || 0) - (b.width || 0));

  if (url && width) {
    entries.push({ url: fullUrl(url), width });
  }

  return entries.map(({ url, width }) => `${url} ${width}w`).join(', ');
};

export default function Image({
  image,
  sizes = '100vw',
  fit = 'cover',
  loading = 'lazy',
  fetchPriority = 'auto',
  className = '',
}: Props) {
  if (!image?.url) return null;

  return (
    <img
      src={fullUrl(image.url)}
      alt={image.alternativeText || ''}
      srcSet={formatSrcset(image.formats, image.url, image.width)}
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={`w-full h-full block ${className}`}
      style={{ objectFit: fit, width: "100%", height: "100%", display: "block" }}

    />
  );
}