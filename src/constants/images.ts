import type { SyntheticEvent } from 'react';

export const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/original';
export const DEFAULT_IMAGE = '/no-image.svg';

export const getImageUrl = (baseUrl: string, path?: string | null): string =>
  path ? `${baseUrl}${path}` : DEFAULT_IMAGE;

export const handleImageError = (
  event: SyntheticEvent<HTMLImageElement>
): void => {
  const image = event.currentTarget;

  if (!image.src.endsWith(DEFAULT_IMAGE)) {
    image.src = DEFAULT_IMAGE;
  }
};
