import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public", "images");
await mkdir(out, { recursive: true });

const jobs = [
  { file: "10.jpeg", name: "obra-sacada", crop: { left: 0, top: 250, width: 1440, height: 1150 } },
  { file: "07.jpg", name: "obra-esquadria-porta", crop: { left: 0, top: 235, width: 1440, height: 1205 } },
  { file: "05.jpg", name: "obra-esquadria-janela" },
  { file: "06.jpeg", name: "obra-box-preto" },
  { file: "08.jpg", name: "obra-box-canto" },
  { file: "04.jpeg", name: "obra-prateleiras" },
  { file: "01.jpg", name: "obra-porta-jateada" },
];

const inputDir = path.join(root, "..", "peek");

for (const job of jobs) {
  let img = sharp(path.join(inputDir, job.file)).rotate();
  if (job.crop) img = img.extract(job.crop);
  await img
    .resize({ width: 1400, withoutEnlargement: false })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${job.name}.webp`));
  console.log("ok", job.name);
}

await sharp(path.join(root, "..", "assets", "hero.jpg"))
  .resize({ width: 2000 })
  .webp({ quality: 84 })
  .toFile(path.join(out, "hero.webp"));

console.log("ok hero");
console.log(await readdir(out));
