import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME}: Built to help your business grow.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0c0c0c";
const CANVAS = "#f1f2f2";
const ACCENT = "#ffaa00";

/** Default share card, used by any page without its own image. */
export default async function OpenGraphImage() {
  const [regular, italic, logo, mark] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/RumelazGekinsa-Regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/RumelazGekinsa-Italic.ttf")),
    readFile(join(process.cwd(), "public/graphics/logo-light.svg")),
    readFile(join(process.cwd(), "public/graphics/asterisk-sm.png")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: INK,
          color: CANVAS,
          fontFamily: "Rumelaz",
          position: "relative",
        }}
      >
        <img
          src={`data:image/png;base64,${mark.toString("base64")}`}
          alt=""
          width={440}
          height={455}
          style={{ position: "absolute", right: -70, bottom: -90 }}
        />
        <img
          src={`data:image/svg+xml;base64,${logo.toString("base64")}`}
          alt=""
          width={202}
          height={70}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05 }}>Built to help your</div>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05 }}>
            business
            <span style={{ color: ACCENT, fontStyle: "italic", marginLeft: 24 }}>grow</span>.
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 32, opacity: 0.7 }}>
            Business growth &amp; digital solutions partner in Addis Ababa
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Rumelaz", data: regular, weight: 400, style: "normal" },
        { name: "Rumelaz", data: italic, weight: 400, style: "italic" },
      ],
    },
  );
}
