/*
 * Genera los assets de marca optimizados a partir de los PNG originales en
 * src/assets/brand/ (que no entran al bundle). Uso: `npm run brand:assets`.
 *
 * Origen: PNG entregados por PROSPERI (carpeta "PrSC - Logos"):
 *   color/  isotipo a color (PR-*.png), texto negro ("Negro") o crema ("Blanco")
 *   mono/   versiones monocromo (PR - *.png)
 *   sc/     versiones con la bajada "soluciones constructivas"
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src/assets/brand");
const LOGOS = path.join(ROOT, "public/assets/Logos");
const PUBLIC = path.join(ROOT, "public");

const CREMA = { r: 0xff, g: 0xf6, b: 0xe9 };
const src = (p) => path.join(SRC, p);

// El negro de marca pasa a crema; terracota y ocre quedan intactos. Así se
// obtiene la versión "a color sobre fondo oscuro" de logos que solo existen
// con texto negro (p. ej. el horizontal con bajada), con la geometría exacta.
async function blackToCrema(file) {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    if (Math.max(data[i], data[i + 1], data[i + 2]) < 60) {
      data[i] = CREMA.r;
      data[i + 1] = CREMA.g;
      data[i + 2] = CREMA.b;
    }
  }
  return sharp(data, { raw: info });
}

async function webp(input, out, resize) {
  const img = typeof input === "string" ? sharp(input) : input;
  const res = await img
    .resize({ ...resize, kernel: "lanczos3" })
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(path.join(LOGOS, out));
  console.log(`${out.padEnd(44)} ${res.width}x${res.height} ${(res.size / 1024).toFixed(1)}KB`);
}

// Isotipo a color sobre cuadrado crema (se distingue en pestañas claras y oscuras).
async function isoOnCrema(size, padRatio) {
  const inner = Math.round(size * (1 - padRatio * 2));
  const iso = await sharp(src("color/PR-ISO Negro.png"))
    .resize({ height: inner, width: inner, fit: "inside", kernel: "lanczos3" })
    .toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: { ...CREMA, alpha: 1 } },
  })
    .composite([{ input: iso, gravity: "center" }])
    .png()
    .toBuffer();
}

// ICO con imágenes PNG embebidas (soportado por todos los navegadores actuales).
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

(async () => {
  fs.mkdirSync(LOGOS, { recursive: true });

  // Header: horizontal a color. Se muestra a 26–34px de alto → 80px cubre 2x+.
  await webp(src("color/PR-Horizontal Negro.png"), "prosperi-horizontal-color-dark.webp", { height: 80 });
  await webp(src("color/PR-Horizontal Blanco.png"), "prosperi-horizontal-color-light.webp", { height: 80 });

  // Hero (siempre sobre foto oscura): versión con bajada, isotipo a color y texto crema.
  await webp(await blackToCrema(src("sc/PRSC - Horizontal.png")), "prosperi-sc-horizontal-color-light.webp", { width: 1240 });
  await webp(await blackToCrema(src("sc/PRSC - Vertical.png")), "prosperi-sc-vertical-color-light.webp", { width: 720 });

  // Footer: isotipo a color chico.
  await webp(src("color/PR-ISO Negro.png"), "prosperi-iso-color-dark.webp", { height: 96 });
  await webp(src("color/PR-ISO Blanco.png"), "prosperi-iso-color-light.webp", { height: 96 });

  // Marca de agua: isotipo monocromo usado como máscara CSS (solo importa el alfa).
  await webp(src("mono/PR - ISO Blanco.png"), "prosperi-iso-mono.webp", { height: 640 });

  // Favicons.
  const icoSizes = [16, 32, 48];
  const icoPngs = [];
  for (const size of icoSizes) icoPngs.push({ size, buf: await isoOnCrema(size, 0.08) });
  fs.writeFileSync(path.join(PUBLIC, "favicon.ico"), buildIco(icoPngs));
  fs.writeFileSync(path.join(PUBLIC, "favicon-32x32.png"), icoPngs[1].buf);
  fs.writeFileSync(path.join(PUBLIC, "favicon-192x192.png"), await isoOnCrema(192, 0.14));
  console.log("favicon.ico (16/32/48), favicon-32x32.png, favicon-192x192.png");

  // Apple touch icon: desde el logo de IG (isotipo a color sobre crema), recortando aire.
  await sharp(src("color/PR - Logo IG.png"))
    .extract({ left: 189, top: 157, width: 1180, height: 1180 })
    .resize(180, 180, { kernel: "lanczos3" })
    .png()
    .toFile(path.join(PUBLIC, "apple-touch-icon.png"));
  console.log("apple-touch-icon.png 180x180");

  // Open Graph: 1200x630, fondo crema, horizontal con bajada centrado.
  const ogLogo = await sharp(src("sc/PRSC - Horizontal.png"))
    .resize({ width: 820, kernel: "lanczos3" })
    .toBuffer();
  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: CREMA },
  })
    .composite([{ input: ogLogo, gravity: "center" }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(PUBLIC, "og-image.jpg"));
  console.log("og-image.jpg 1200x630");
})();
