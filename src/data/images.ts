import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

/** Look up an image in src/assets/images by file name, without the extension. */
export function image(name: string): ImageMetadata {
  const key = Object.keys(files).find((k) => k.split('/').pop()!.replace(/\.\w+$/, '') === name);
  if (!key) throw new Error(`No image named "${name}" in src/assets/images. Run "npm run assets" first.`);
  return files[key].default;
}
