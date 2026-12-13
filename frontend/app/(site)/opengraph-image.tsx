import { ImageResponse } from "next/og";
import { SITE } from "../lib/site";

export const alt = `${SITE.name}, desarrollo web y clases en Madrid`;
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
          background: "#F3EFE6",
          color: "#18181A",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: "#E8E3D5",
            padding: "20px 28px",
            marginTop: -64,
            marginLeft: -64,
            marginRight: -64,
            width: 1200,
            borderBottom: "1px solid #9FA4A8",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: "#B8382B",
              color: "#F3EFE6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>
            {SITE.domain}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            <div style={{ display: "flex" }}>Desarrollo web y clases</div>
            <div style={{ display: "flex" }}>
              de programación en Madrid
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#4A4D50" }}>
            {SITE.name}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            height: 6,
            background: "#B8382B",
            width: "36%",
            borderRadius: 4,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
