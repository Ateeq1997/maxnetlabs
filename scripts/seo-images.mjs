/**
 * npm run seo:images
 *
 * 1. Draws the logo PNGs in public/images/brand from the vector logo.
 * 2. Prepares the company's OWN photos for the web: every image in
 *    photo-originals/ is resized, compressed and saved to
 *    public/images/company/ under a search-friendly file name.
 *
 * Both get creator, copyright and description metadata, plus GPS coordinates
 * once `geo` is set in src/data/site.ts. Originals are never changed.
 *
 * Name originals by what they show ("shopify store design meeting.jpg"): the
 * name becomes the file name and description. Do not put stock photos here;
 * this would claim their copyright and give them a false location.
 *
 * next/image strips metadata, so show these with its `unoptimized` prop.
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

import { MONOGRAM, WORDMARK } from "../src/components/experience/brand-paths.ts";
import { siteConfig } from "../src/data/site.ts";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const originals = path.join(root, "photo-originals");
const brandDir = path.join(root, "public/images/brand");
const companyDir = path.join(root, "public/images/company");

/** Decimal degrees -> EXIF degrees/minutes/seconds rationals. */
function dms(value) {
  const total = Math.round(Math.abs(value) * 3600 * 100);
  const degrees = Math.floor(total / 360000);
  const minutes = Math.floor((total % 360000) / 6000);
  return `${degrees}/1 ${minutes}/1 ${total % 6000}/100`;
}

function metadata(description) {
  const year = new Date().getFullYear();
  const { geo } = siteConfig;
  return {
    IFD0: {
      ImageDescription: description,
      Artist: siteConfig.name,
      Copyright: `(c) ${year} ${siteConfig.legalName}, ${siteConfig.url}`,
    },
    ...(geo && {
      IFD3: {
        GPSLatitudeRef: geo.latitude < 0 ? "S" : "N",
        GPSLatitude: dms(geo.latitude),
        GPSLongitudeRef: geo.longitude < 0 ? "W" : "E",
        GPSLongitude: dms(geo.longitude),
      },
    }),
  };
}

async function drawLogo(shape, file, width, height, padding, description) {
  const scale = Math.min(
    (width - padding * 2) / shape.width,
    (height - padding * 2) / shape.height
  );
  const x = (width - shape.width * scale) / 2;
  const y = (height - shape.height * scale) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#ffffff"/><g transform="translate(${x} ${y}) scale(${scale})"><path d="${shape.ink}" fill="#06060b"/><path d="${shape.gold}" fill="#e3ae28"/></g></svg>`;
  await sharp(Buffer.from(svg))
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .withExif(metadata(description))
    .toFile(path.join(brandDir, file));
  console.log(`logo   ${file}`);
}

await mkdir(brandDir, { recursive: true });
await drawLogo(MONOGRAM, "maxnet-labs-monogram.png", 512, 512, 96, `${siteConfig.name} monogram`);
await drawLogo(WORDMARK, "maxnet-labs-logo.png", 1200, 400, 100, `${siteConfig.name} logo`);

const files = (await readdir(originals).catch(() => [])).filter((file) =>
  /\.(jpe?g|png|webp|tiff?)$/i.test(file)
);
if (files.length) await mkdir(companyDir, { recursive: true });
for (const file of files) {
  const description = path.parse(file).name.replace(/[-_]+/g, " ").trim();
  const slug = description.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  await sharp(path.join(originals, file))
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .withExif(metadata(`${description} - ${siteConfig.name}`))
    .toFile(path.join(companyDir, `${slug}.jpg`));
  console.log(`photo  ${slug}.jpg`);
}

console.log(
  siteConfig.geo
    ? `Geotagged with ${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`
    : "Not geotagged: set `geo` in src/data/site.ts first, then run this again."
);
