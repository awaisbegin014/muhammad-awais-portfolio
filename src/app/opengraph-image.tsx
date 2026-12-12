import { ImageResponse } from "next/og";

import { owner } from "@/data/portfolio";

export const alt = `${owner.name}, full-stack developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Matches the layer colors in globals.css, which are not available here.
const layers = [
  { label: "Interface", color: "#2b66f6" },
  { label: "Server", color: "#34d3a2" },
  { label: "Data", color: "#ffb83d" },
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
          background: "#f1f6ff",
          color: "#1a2233",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, letterSpacing: -2 }}>{owner.name}</div>
          <div style={{ fontSize: 44, marginTop: 12, color: "#535e75" }}>Full-stack developer in Karachi</div>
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
                color: layer.label === "Interface" ? "white" : "#1a2233",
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
