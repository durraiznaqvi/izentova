import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  const markBase64 = readFileSync(join(process.cwd(), "public/brand/izentova-mark.png")).toString(
    "base64"
  );
  const markSrc = `data:image/png;base64,${markBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#090d18",
          backgroundImage:
            "radial-gradient(ellipse 55% 60% at 75% 15%, rgba(64,224,255,0.16), transparent 60%), radial-gradient(ellipse 45% 50% at 10% 100%, rgba(124,107,255,0.14), transparent 65%)",
          padding: "90px",
          position: "relative",
        }}
      >
        <svg width="200" height="1" style={{ position: "absolute", top: 90, left: 90 }}>
          <line x1="0" y1="0.5" x2="200" y2="0.5" stroke="#40E0FF" strokeWidth="1" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={markSrc}
          width={92}
          height={82}
          alt=""
          style={{ position: "absolute", top: 86, right: 96 }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: "#40E0FF",
              boxShadow: "0 0 30px 6px rgba(64,224,255,0.6)",
            }}
          />
          <div
            style={{
              color: "#8390ae",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Izentova Solutions
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            color: "#f6f9ff",
            fontSize: 100,
            fontWeight: 600,
            letterSpacing: -2,
          }}
        >
          IZENTOVA
        </div>
        <div style={{ marginTop: 20, color: "#b7c2dd", fontSize: 30 }}>
          Engineering the Intelligent Future.
        </div>
      </div>
    ),
    { ...size }
  );
}
