import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(135deg, #f7f0df 0%, #efe2c2 100%)",
          padding: 54,
          color: "#102a1f",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            gap: 78,
            border: "2px solid #e0cf9f",
            borderRadius: 34,
            background: "#fffaf0",
            padding: "0 84px",
          }}
        >
          <div
            style={{
              width: 210,
              height: 210,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 36,
              background: "#f7f0df",
              border: "5px solid #123d2c",
              color: "#123d2c",
              fontSize: 116,
              fontWeight: 700,
              fontFamily: "serif",
            }}
          >
            م
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 78, fontWeight: 800, fontFamily: "serif" }}>
              Maktabah
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 34,
                fontWeight: 700,
                color: "#123d2c",
              }}
            >
              Knowledge. Curated. Trusted.
            </div>
            <div
              style={{
                marginTop: 28,
                fontSize: 28,
                color: "#5f5a4d",
                maxWidth: 650,
                lineHeight: 1.35,
              }}
            >
              Find Islamic knowledge without the algorithm.
            </div>
          </div>
        </div>
      </div>,
    size
  );
}
