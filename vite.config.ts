import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
};

/**
 * Serves the repository's original root `image/` and `images/` folders in dev
 * and copies them into `dist/` on build so no images need to be duplicated in Git.
 */
function retainRootMediaPlugin(): Plugin {
  const mediaDirs = ["image", "images"];
  let rootDir = process.cwd();
  let outDir = "dist";

  return {
    name: "retain-root-media",
    configResolved(config) {
      rootDir = config.root;
      outDir = config.build.outDir;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        const cleanUrl = decodeURIComponent(req.url.split("?")[0]);

        for (const dir of mediaDirs) {
          const prefix = `/${dir}/`;
          if (cleanUrl.startsWith(prefix)) {
            const basePath = path.resolve(rootDir, dir);
            const relFile = cleanUrl.slice(prefix.length);
            const targetPath = path.resolve(basePath, relFile);

            if (
              targetPath.startsWith(basePath + path.sep) &&
              fs.existsSync(targetPath) &&
              fs.statSync(targetPath).isFile()
            ) {
              const ext = path.extname(targetPath).toLowerCase();
              res.setHeader(
                "Content-Type",
                MIME_TYPES[ext] || "application/octet-stream"
              );
              fs.createReadStream(targetPath).pipe(res);
              return;
            }
          }
        }
        next();
      });
    },
    writeBundle() {
      for (const dir of mediaDirs) {
        const srcPath = path.resolve(rootDir, dir);
        const destPath = path.resolve(rootDir, outDir, dir);
        if (fs.existsSync(srcPath)) {
          fs.cpSync(srcPath, destPath, { recursive: true, force: true });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), retainRootMediaPlugin()],
  base: "./",
});
