/* eslint-disable no-console */
// Compress all images under public/portfolio/* recursively.
// - Resizes anything > 1920px wide down to 1920px
// - Re-encodes JPEG at quality 80
// - Re-encodes PNG: if opaque -> JPEG q80 (delete original); if has alpha -> PNG (palette+compression 9)
// - WEBP -> q80
// - Skips videos and svg/gif
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(process.cwd(), "public", "portfolio");
const MAX_WIDTH = 1920;
const JPEG_Q = 80;
const WEBP_Q = 80;

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
// .gif / .svg / .avif left untouched

function walk(dir) {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith(".")) continue;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function fmt(bytes) {
  if (bytes > 1024 * 1024) return (bytes / 1024 / 1024).toFixed(2) + " MB";
  return (bytes / 1024).toFixed(1) + " KB";
}

async function processFile(file) {
  const ext = path.extname(file).toLowerCase();
  if (!IMAGE_EXT.has(ext)) return null;

  const before = fs.statSync(file).size;
  const buf = fs.readFileSync(file);
  const img = sharp(buf, { failOn: "none" });
  const meta = await img.metadata();

  const pipeline = sharp(buf, { failOn: "none" }).rotate(); // honor EXIF orientation
  if (meta.width && meta.width > MAX_WIDTH) {
    pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  let outPath = file;
  let outBuf;

  if (ext === ".jpg" || ext === ".jpeg") {
    outBuf = await pipeline
      .jpeg({ quality: JPEG_Q, mozjpeg: true, progressive: true })
      .toBuffer();
  } else if (ext === ".png") {
    const opaque = !meta.hasAlpha;
    if (opaque) {
      // Convert opaque PNG -> JPEG
      outBuf = await pipeline
        .jpeg({ quality: JPEG_Q, mozjpeg: true, progressive: true })
        .toBuffer();
      outPath = file.slice(0, -ext.length) + ".jpg";
    } else {
      outBuf = await pipeline
        .png({ compressionLevel: 9, palette: true, quality: JPEG_Q })
        .toBuffer();
    }
  } else if (ext === ".webp") {
    outBuf = await pipeline.webp({ quality: WEBP_Q }).toBuffer();
  } else {
    return null;
  }

  // Only write if smaller (or extension changed)
  const after = outBuf.length;
  const extChanged = outPath !== file;
  if (!extChanged && after >= before) {
    return { file, before, after: before, skipped: true };
  }

  fs.writeFileSync(outPath, outBuf);
  if (extChanged) fs.unlinkSync(file);

  return { file, outPath, before, after, extChanged };
}

(async () => {
  if (!fs.existsSync(ROOT)) {
    console.error("Missing folder:", ROOT);
    process.exit(1);
  }
  const all = walk(ROOT);
  const images = all.filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()));
  console.log(`Found ${images.length} images to process under ${ROOT}`);

  let totalBefore = 0;
  let totalAfter = 0;
  let converted = 0;
  let skipped = 0;
  let errors = 0;

  for (const f of images) {
    try {
      const r = await processFile(f);
      if (!r) continue;
      totalBefore += r.before;
      totalAfter += r.after;
      if (r.skipped) {
        skipped++;
        console.log(`= ${path.relative(process.cwd(), f)} (no gain, kept)`);
      } else {
        if (r.extChanged) converted++;
        const pct = ((1 - r.after / r.before) * 100).toFixed(1);
        console.log(
          `${r.extChanged ? "→" : "✓"} ${path.relative(process.cwd(), r.outPath)}  ${fmt(r.before)} → ${fmt(r.after)}  (-${pct}%)`
        );
      }
    } catch (err) {
      errors++;
      console.warn(`✗ ${f}: ${err.message}`);
    }
  }

  console.log("\n--- Summary ---");
  console.log(`Images processed: ${images.length}`);
  console.log(`PNG→JPG conversions: ${converted}`);
  console.log(`Skipped (no gain): ${skipped}`);
  console.log(`Errors: ${errors}`);
  console.log(`Total before: ${fmt(totalBefore)}`);
  console.log(`Total after:  ${fmt(totalAfter)}`);
  const saved = totalBefore - totalAfter;
  const pct = totalBefore ? ((saved / totalBefore) * 100).toFixed(1) : "0";
  console.log(`Saved: ${fmt(saved)} (-${pct}%)`);
})();
