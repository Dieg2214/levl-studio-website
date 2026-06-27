/* eslint-disable no-console */
// Compress all videos under public/portfolio/* recursively with ffmpeg.
// - Scales down to 1080p (height max 1080), keeps AR, even dims
// - Re-encodes to H.264 CRF 23, preset slow, faststart (web playback)
// - Re-encodes audio to AAC 128k
// - Only replaces the original if the new file is smaller
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(process.cwd(), "public", "portfolio");
const VIDEO_EXT = new Set([".mp4", ".mov", ".m4v", ".webm"]);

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

function processFile(file) {
  const ext = path.extname(file).toLowerCase();
  if (!VIDEO_EXT.has(ext)) return null;

  const before = fs.statSync(file).size;
  const dir = path.dirname(file);
  const base = path.basename(file, ext);
  // Always output .mp4 (H.264 + AAC). If input was already .mp4 we write to a tmp then swap.
  const outPath = path.join(dir, `${base}.compressed.mp4`);

  const args = [
    "-y",
    "-i", file,
    "-vf", "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease,scale=trunc(iw/2)*2:trunc(ih/2)*2",
    "-c:v", "libx264",
    "-preset", "slow",
    "-crf", "23",
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    "-c:a", "aac",
    "-b:a", "128k",
    "-ac", "2",
    outPath,
  ];

  const res = spawnSync("ffmpeg", args, { stdio: ["ignore", "ignore", "pipe"] });
  if (res.status !== 0) {
    if (fs.existsSync(outPath)) fs.unlinkSync(outPath);
    const stderr = (res.stderr || "").toString().split("\n").slice(-5).join("\n");
    throw new Error(`ffmpeg failed: ${stderr}`);
  }

  const after = fs.statSync(outPath).size;
  if (after >= before) {
    // No gain: keep original, drop the compressed file
    fs.unlinkSync(outPath);
    return { file, before, after: before, skipped: true };
  }

  // Replace original. If original wasn't .mp4, we delete the original (extension changes).
  const finalPath = path.join(dir, `${base}.mp4`);
  if (fs.existsSync(finalPath) && finalPath !== file) {
    // Shouldn't happen but be safe
    fs.unlinkSync(finalPath);
  }
  fs.unlinkSync(file);
  fs.renameSync(outPath, finalPath);

  return {
    file,
    outPath: finalPath,
    before,
    after,
    extChanged: finalPath !== file,
  };
}

(function main() {
  if (!fs.existsSync(ROOT)) {
    console.error("Missing folder:", ROOT);
    process.exit(1);
  }
  const all = walk(ROOT);
  const videos = all.filter((f) => VIDEO_EXT.has(path.extname(f).toLowerCase()));
  console.log(`Found ${videos.length} videos to process under ${ROOT}`);

  let totalBefore = 0;
  let totalAfter = 0;
  let converted = 0;
  let skipped = 0;
  let errors = 0;

  videos.forEach((f, idx) => {
    const rel = path.relative(process.cwd(), f);
    process.stdout.write(`[${idx + 1}/${videos.length}] ${rel} ... `);
    try {
      const r = processFile(f);
      if (!r) {
        console.log("(unsupported)");
        return;
      }
      totalBefore += r.before;
      totalAfter += r.after;
      if (r.skipped) {
        skipped++;
        console.log(`= (no gain, kept ${fmt(r.before)})`);
      } else {
        if (r.extChanged) converted++;
        const pct = ((1 - r.after / r.before) * 100).toFixed(1);
        console.log(`${fmt(r.before)} → ${fmt(r.after)} (-${pct}%)${r.extChanged ? " [ext→mp4]" : ""}`);
      }
    } catch (err) {
      errors++;
      console.log(`✗ ${err.message}`);
    }
  });

  console.log("\n--- Summary ---");
  console.log(`Videos processed: ${videos.length}`);
  console.log(`Extension conversions to mp4: ${converted}`);
  console.log(`Skipped (no gain): ${skipped}`);
  console.log(`Errors: ${errors}`);
  console.log(`Total before: ${fmt(totalBefore)}`);
  console.log(`Total after:  ${fmt(totalAfter)}`);
  const saved = totalBefore - totalAfter;
  const pct = totalBefore ? ((saved / totalBefore) * 100).toFixed(1) : "0";
  console.log(`Saved: ${fmt(saved)} (-${pct}%)`);
})();
