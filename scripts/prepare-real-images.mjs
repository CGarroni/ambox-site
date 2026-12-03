import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public", "images");
const input = path.join(root, "..", "files");
await mkdir(out, { recursive: true });

/** Fotos reais da AM BOX: recorte pensado para o card do portfólio. */
const jobs = [
  {
    file: "box-canto-depois.jpg",
    name: "obra-box-canto",
    crop: { left: 30, top: 60, width: 1010, height: 1330 },
  },
  { file: "prateleira-vazia-crop.jpg", name: "obra-prateleiras" },
  { file: "divisoria-vidro-fume.jpg", name: "obra-divisoria-fume" },
  { file: "janela-correr-4-folhas.jpg", name: "obra-janela-correr" },
  { file: "sala-vidro-pronta-2.jpg", name: "obra-sala-vidro" },
];

for (const job of jobs) {
  const maxWidth = job.maxWidth ?? 1400;
  let img = sharp(path.join(input, job.file)).rotate();
  if (job.crop) img = img.extract(job.crop);
  const { width } = await img.metadata();
  await img
    .resize({ width: Math.min(width ?? maxWidth, maxWidth), withoutEnlargement: true })
    .modulate({ saturation: 1.04 })
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 84 })
    .toFile(path.join(out, `${job.name}.webp`));
  console.log("ok", job.name);
}
