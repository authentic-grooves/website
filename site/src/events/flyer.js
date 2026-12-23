// The flyer's image tag, served from Sanity's image CDN and resized there by URL parameters
// (https://github.com/sanity-io/image-url#readme). Width and height are set so the page does not shift as the image
// loads (docs/design.md, "What counts as working": layout shift of 0.1 or less).
import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient } from './sanity.js';

const builder = createImageUrlBuilder(sanityClient);
const WIDTHS = [400, 800, 1200];

// Sanity image asset IDs carry the original size: image-<id>-<width>x<height>-<format>
// (https://www.sanity.io/docs/apis-and-sdks/image-urls).
const ASSET_SIZE = /^image-[A-Za-z0-9]+-(\d+)x(\d+)-[a-z0-9]+$/;

export function flyerImage(flyer) {
  const size = ASSET_SIZE.exec(flyer?.asset?._ref ?? '');
  if (!size) return null;
  const [originalWidth, originalHeight] = [Number(size[1]), Number(size[2])];
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, originalWidth)))];
  const url = (w) => builder.image(flyer).width(w).fit('max').auto('format').url();
  const width = Math.min(800, originalWidth);
  return {
    src: url(width),
    srcset: widths.map((w) => `${url(w)} ${w}w`).join(', '),
    width,
    height: Math.round((width * originalHeight) / originalWidth),
    alt: flyer.alt ?? '',
  };
}
