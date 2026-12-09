import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import en from "@/dictionaries/en.json";

// The picture shown when a link to the site is shared. Built once at build time.
// English, like the page title, since the link is often shared outside Sweden.
export const alt = "Kalid Muhumed, Computer Engineer & Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/hero-portrait.jpg"));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: "#141413",
          color: "#fbfbf9",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img
          src={portraitSrc}
          width={280}
          height={280}
          alt=""
          style={{ borderRadius: 9999, border: "4px solid rgba(255,255,255,0.08)" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#d97757" }}>
            KALIDMUHUMED.SE
          </div>
          <div style={{ marginTop: 20, fontSize: 76, fontWeight: 700 }}>
            {en.hero.name}
          </div>
          <div style={{ marginTop: 16, fontSize: 38, color: "#a39e93" }}>
            {en.hero.titleLine1}
          </div>
          <div style={{ fontSize: 38, color: "#a39e93" }}>{en.hero.titleLine2}</div>
        </div>
      </div>
    ),
    size,
  );
}
