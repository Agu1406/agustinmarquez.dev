import { ImageResponse } from "next/og";
import { SITE } from "../lib/site";

export const runtime = "edge";
export const alt = `${SITE.name} — desarrollo web y clases en Madrid`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0d10",
          color: "#e8eaed",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: "#14181f",
            padding: "20px 28px",
            margin: "-64px -64px 0",
            width: "calc(100% + 128px)",
            borderBottom: "1px solid #2a3140",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: "#5b8cff",
              color: "#0b0d10",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <span style={{ fontSize: 28, fontWeight: 700 }}>{SITE.domain}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.1 }}>
            Desarrollo web y clases
            <br />
            de programación en Madrid
          </div>
          <div style={{ fontSize: 26, color: "#9aa3b2" }}>{SITE.name}</div>
        </div>
        <div
          style={{
            display: "flex",
            height: 6,
            background: "#5b8cff",
            width: "36%",
            borderRadius: 4,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
