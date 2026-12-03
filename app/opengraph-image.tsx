import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export const alt =
  "AM BOX — Vidros e Esquadrias de Alto Padrão em Canoas, Porto Alegre e Grande Porto Alegre";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const brandDir = path.join(process.cwd(), "app", "_brand");

function markSvg(pixels: number, strokeWidth = 2.4) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${pixels}" height="${pixels}" fill="none"><g stroke-width="${strokeWidth}" stroke-linejoin="round" stroke-linecap="round"><path d="M24 4 44 13.5 24 23 4 13.5Z" stroke="#38BDF8" /><path d="M4 22 24 31.5 44 22" stroke="rgba(255,255,255,.45)" /><path d="M4 30.5 24 40 44 30.5" stroke="rgba(255,255,255,.22)" /></g></svg>`;
}

function dataUri(svg: string) {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export default async function Image() {
  const [syne, inter, interSemi] = await Promise.all([
    readFile(path.join(brandDir, "syne-700.ttf")),
    readFile(path.join(brandDir, "inter-400.ttf")),
    readFile(path.join(brandDir, "inter-600.ttf")),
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
          padding: "66px 74px",
          backgroundColor: "#060d1a",
          backgroundImage:
            "linear-gradient(135deg, #060d1a 0%, #0b1528 50%, #0a233b 100%)",
          fontFamily: "Inter",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 46,
            right: -10,
            display: "flex",
            opacity: 0.08,
          }}
        >
          <img src={dataUri(markSvg(500))} width={500} height={500} alt="" />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={dataUri(markSvg(66, 2.4))} width={66} height={66} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: "Syne",
                fontWeight: 700,
                fontSize: 36,
                letterSpacing: "0.2em",
                color: "#ffffff",
                lineHeight: 1,
              }}
            >
              AM BOX
            </span>
            <span
              style={{
                fontSize: 15,
                letterSpacing: "0.34em",
                textTransform: "uppercase",
                color: "#7dd3fc",
                marginTop: 11,
              }}
            >
              Vidros &amp; Esquadrias
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Syne",
            fontWeight: 700,
            fontSize: 60,
            lineHeight: 1.16,
            letterSpacing: "-0.01em",
            color: "#ffffff",
          }}
        >
          <div style={{ display: "flex" }}>Transparência, Precisão</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 17 }}>
            <span>e</span>
            <span style={{ color: "#38bdf8" }}>Sofisticação</span>
            <span>em Cada</span>
          </div>
          <div style={{ display: "flex" }}>Detalhe.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              width: "100%",
              height: 2,
              backgroundColor: "rgba(255,255,255,0.14)",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  display: "flex",
                  width: 9,
                  height: 9,
                  borderRadius: 9,
                  backgroundColor: "#38bdf8",
                }}
              />
              <span
                style={{
                  fontFamily: "Inter",
                  fontWeight: 600,
                  fontSize: 18,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.62)",
                }}
              >
                Canoas · Porto Alegre · Grande Porto Alegre
              </span>
            </div>
            <span
              style={{
                fontSize: 18,
                color: "rgba(255,255,255,0.45)",
              }}
            >
              (51) 99353-2669
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Syne", data: syne, weight: 700, style: "normal" },
        { name: "Inter", data: inter, weight: 400, style: "normal" },
        { name: "Inter", data: interSemi, weight: 600, style: "normal" },
      ],
    },
  );
}
