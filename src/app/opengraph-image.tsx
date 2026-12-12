import { ImageResponse } from "next/og";

import { owner } from "@/data/portfolio";

export const alt = `${owner.name}, full-stack developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Matches the layer colors in globals.css, which are not available here.
const layers = [
  { label: "Interface", color: "#1d56c9" },
  { label: "Server", color: "#08704a" },
  { label: "Data", color: "#915400" },
];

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
          padding: 80,
          background: "white",
          color: "#1c1f23",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, letterSpacing: -2 }}>{owner.name}</div>
          <div style={{ fontSize: 44, marginTop: 12, color: "#555c66" }}>Full-stack developer in Karachi</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {layers.map((layer) => (
            <div
              key={layer.label}
              style={{
                flex: 1,
                display: "flex",
                padding: "28px 32px",
                borderRadius: 16,
                fontSize: 40,
                color: "white",
                background: layer.color,
              }}
            >
              {layer.label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
