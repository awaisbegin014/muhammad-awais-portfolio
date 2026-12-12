import { ImageResponse } from "next/og";

import { owner } from "@/data/portfolio";

export const alt = `${owner.name}, full-stack developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Matches the layer colors in globals.css, which are not available here.
const layers = [
  { label: "Interface", color: "#e3ecf8" },
  { label: "Server", color: "#e1efe7" },
  { label: "Data", color: "#f9f0dc" },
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
          color: "#2d3543",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, letterSpacing: -2 }}>{owner.name}</div>
          <div style={{ fontSize: 44, marginTop: 12, color: "#5d6778" }}>Full-stack developer in Karachi</div>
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
                color: "#2d3543",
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
