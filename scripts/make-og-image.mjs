// Renders the WhatsApp / social share banner (1200x630) to src/app/opengraph-image.jpg
// usage (from the project folder): node scripts/make-og-image.mjs .
import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = resolve(process.argv[2] ?? ".");
const require = createRequire(join(root, "package.json"));
const sharp = require("sharp");
const React = require("react");
const { ImageResponse } = require("next/og");
const h = React.createElement;

const W = 1200, H = 630;
const bg = await sharp(join(root, "public/images/tower-night.jpg"))
  .resize(W, H, { fit: "cover", position: "centre" })
  .jpeg({ quality: 80 })
  .toBuffer();
const icon = await readFile(join(root, "src/app/icon.svg"), "utf8");
const iconUri = "data:image/svg+xml;base64," + Buffer.from(icon).toString("base64");

const el = h(
  "div",
  { style: { width: W, height: H, display: "flex", position: "relative", fontFamily: "Geist", color: "#ffffff" } },
  h("img", { src: "data:image/jpeg;base64," + bg.toString("base64"), width: W, height: H, style: { position: "absolute", left: 0, top: 0 } }),
  h("div", {
    style: {
      position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex",
      backgroundImage: "linear-gradient(90deg, rgba(4,23,15,0.97) 0%, rgba(4,23,15,0.9) 42%, rgba(4,23,15,0.35) 75%, rgba(4,23,15,0.15) 100%)",
    },
  }),
  h(
    "div",
    { style: { position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", width: 760 } },
    // logo
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 18 } },
      h("img", { src: iconUri, width: 72, height: 72 }),
      h(
        "div",
        { style: { display: "flex", flexDirection: "column" } },
        h("div", { style: { display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: 5 } },
          h("span", { style: { color: "#3fbf7f" } }, "GREEN"),
          h("span", { style: { marginLeft: 12 } }, "ORCHID")),
        h("div", { style: { fontSize: 15, letterSpacing: 7, color: "#a8ecc8", marginTop: 4 } }, "HOTEL & RESIDENCES"),
      ),
    ),
    // headline
    h("div", { style: { display: "flex", flexDirection: "column", marginTop: 46, fontSize: 74, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 } },
      h("span", null, "Where the city"),
      h("span", { style: { color: "#3fbf7f" } }, "learns to rest.")),
    h("div", { style: { marginTop: 24, fontSize: 26, color: "#cfe3d8" } }, "Luxury hotel & rooftop spa · Hatigaon, Guwahati"),
    h(
      "div",
      { style: { display: "flex", marginTop: 36 } },
      h("div", { style: { display: "flex", background: "#3fbf7f", color: "#04170f", fontSize: 24, fontWeight: 700, padding: "16px 34px", borderRadius: 999 } }, "Reserve your stay  →"),
    ),
  ),
  // brand stripe
  h("div", { style: { position: "absolute", left: 0, bottom: 0, width: W, height: 10, display: "flex", backgroundImage: "linear-gradient(90deg, #0b5434, #3fbf7f, #a8ecc8)" } }),
);

const res = new ImageResponse(el, { width: W, height: H });
const png = Buffer.from(await res.arrayBuffer());
const out = join(root, "src/app/opengraph-image.jpg");
await writeFile(out, await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toBuffer());
console.log("wrote", out);
