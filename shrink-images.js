import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SKIP_UNDER = 500 * 1024; // already small enough
const BANNER_SIZE = 2560; // longest side for full-screen banner photos
const PHOTO_SIZE = 1600; // longest side for everything else

// Shrinks large photos in the finished build, so the client can upload pictures
// straight from a phone. The originals in public/images are never changed.
export default function shrinkImages() {
  let config;
  return {
    name: "shrink-images",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir);
      const folder = path.join(outDir, "images");
      const home = JSON.parse(
        await readFile(path.join(config.root, "content/home.json"), "utf8"),
      );
      const banners = new Set(home.hero.slides.map((slide) => slide.image));

      for (const name of await readdir(folder, { recursive: true })) {
        if (!/\.(jpe?g|png|webp)$/i.test(name)) continue;
        const file = path.join(folder, name);
        const before = (await stat(file)).size;
        if (before <= SKIP_UNDER) continue;

        const url = `/images/${name.split(path.sep).join("/")}`;
        const size = banners.has(url) ? BANNER_SIZE : PHOTO_SIZE;
        try {
          const image = sharp(await readFile(file)).rotate(); // keep phone photos upright
          const { format } = await image.metadata();
          const output = await image
            .resize(size, size, { fit: "inside", withoutEnlargement: true })
            .toFormat(format, format === "png" ? { palette: true } : { quality: 80 })
            .toBuffer();
          if (output.length < before) {
            await writeFile(file, output);
            const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
            config.logger.info(`shrunk ${url}: ${kb(before)} -> ${kb(output.length)}`);
          }
        } catch (error) {
          // One unreadable photo must not stop the website from publishing.
          config.logger.warn(`could not shrink ${url}: ${error.message}`);
        }
      }
    },
  };
}
