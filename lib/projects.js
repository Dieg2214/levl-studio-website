import fs from "node:fs";
import path from "node:path";

// ─────────────────────────────────────────────────────────────
//  LEVL STUDIO — Configuration des topics de la galerie
//  Pour ajouter/retirer un topic : modifie simplement cette liste.
//  Le "folder" doit correspondre au nom du dossier dans
//  /public/portfolio/<folder>/
// ─────────────────────────────────────────────────────────────
export const TOPICS = [
  { name: "AI Avatar", folder: "ai-avatar" },
  { name: "Jewels", folder: "jewels" },
  { name: "Surfing", folder: "surfing" },
  { name: "Clothes", folder: "clothes" },
  { name: "Skincare", folder: "skincare" },
  { name: "Bag", folder: "bag" },
  { name: "Formule 1", folder: "formule-1" },
  { name: "Running", folder: "running" },
];

const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"];
const VIDEO_EXT = [".mp4", ".webm", ".mov", ".m4v"];

function readFolder(folder) {
  const dir = path.join(process.cwd(), "public", "portfolio", folder);
  let files = [];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return [];
  }

  return files
    .filter((file) => !file.startsWith(".")) // ignore .DS_Store, etc.
    .map((file) => {
      const ext = path.extname(file).toLowerCase();
      let kind = null;
      if (IMAGE_EXT.includes(ext)) kind = "image";
      else if (VIDEO_EXT.includes(ext)) kind = "video";
      if (!kind) return null;
      return {
        src: `/portfolio/${folder}/${file}`,
        kind,
        file,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.file.localeCompare(b.file, "fr", { numeric: true }));
}

// Lit le contenu réel des dossiers au moment du build (côté serveur).
// Renvoie un tableau de médias prêt pour la galerie.
export function getGalleryData() {
  const items = [];
  for (const topic of TOPICS) {
    const media = readFolder(topic.folder);
    for (const m of media) {
      items.push({
        topic: topic.name,
        folder: topic.folder,
        src: m.src,
        kind: m.kind,
      });
    }
  }
  return items;
}
