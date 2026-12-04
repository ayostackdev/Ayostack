import { ImageResponse } from "next/og.js";
import { writeFile, readFile } from "node:fs/promises";
import { createElement } from "react";

const size = { width: 1200, height: 630 };

const favicon = await readFile("public/favicon.png");
const OG_ICON = `data:image/png;base64,${favicon.toString("base64")}`;

await writeFile(
  "src/app/og-icon.ts",
  `// Auto-generated from public/favicon.png. Regenerate via scripts/generate-og.mjs\nexport const OG_ICON = ${JSON.stringify(
    OG_ICON
  )};\n`
);

const image = new ImageResponse(
  createElement(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #071026 0%, #0b1733 100%)",
        color: "#fff",
        fontFamily: "sans-serif",
      },
    },
    createElement(
      "div",
      { style: { display: "flex", alignItems: "center", marginBottom: 28 } },
      createElement("img", {
        src: OG_ICON,
        alt: "Ayostack",
        width: 96,
        height: 96,
        style: { borderRadius: 24, marginRight: 24 },
      }),
      createElement(
        "div",
        {
          style: {
            fontSize: 28,
            color: "#60a5fa",
            letterSpacing: 4,
            textTransform: "uppercase",
          },
        },
        "Ayostack"
      )
    ),
    createElement(
      "div",
      { style: { fontSize: 64, fontWeight: 800, lineHeight: 1.1, marginBottom: 24 } },
      "Software Engineer"
    ),
    createElement(
      "div",
      { style: { fontSize: 28, color: "#cbd5e1", maxWidth: 900, lineHeight: 1.4 } },
      "Backend engineering, distributed systems, and intelligent software products."
    )
  ),
  size
);

const buffer = Buffer.from(await image.arrayBuffer());
await writeFile("public/og-image.png", buffer);
console.log(`Wrote public/og-image.png (${buffer.length} bytes)`);