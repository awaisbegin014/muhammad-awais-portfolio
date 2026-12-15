import { ImageResponse } from "next/og";

import { owner } from "@/data/portfolio";

export const alt = `${owner.name}, software developer working across full-stack products, applied AI and research`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stages = ["Build", "Evaluate", "Ship"];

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
          background: "#eef4f2",
          color: "#1d3a42",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, letterSpacing: -2 }}>{owner.name}</div>
          <div style={{ fontSize: 40, marginTop: 12, color: "#4a656c" }}>
            Full-stack products · Applied AI · Computer vision research
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {stages.map((stage) => (
            <div
              key={stage}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "24px 32px",
                border: "4px solid #c6d8d5",
                borderRadius: 14,
                fontSize: 40,
                background: "#e2ecea",
              }}
            >
              {stage}
              <div style={{ width: 22, height: 22, borderRadius: 11, background: "#a5493d" }} />
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
