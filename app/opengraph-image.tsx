import { ImageResponse } from "next/og";

export const alt = "FreteLab — Calculadoras gratuitas para caminhoneiros";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, letterSpacing: -2 }}>
          Frete<span style={{ color: "#f59e0b" }}>Lab</span>
        </div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#cbd5e1", lineHeight: 1.25 }}>
          Calculadoras gratuitas de frete, tabela ANTT,
          hora parada e custo por km
        </div>
        <div style={{ fontSize: 30, marginTop: 36, color: "#f59e0b", fontWeight: 700 }}>
          fretelab.com.br
        </div>
      </div>
    ),
    { ...size }
  );
}
