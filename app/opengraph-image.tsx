import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: star patterns in code`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const rows = ["    *    ", "   ***   ", "  *****  ", " ******* ", "*********"];

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 80,
          background: "#0d0d0b",
          color: "#f3f0e8",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 34, color: "#a8a49a", maxWidth: 560 }}>{site.tagline}</div>
          <div style={{ fontSize: 24, color: "#e03c24" }}>Java · C++ · C# · JS/TS · Pseudocode</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 52, lineHeight: 1.1, color: "#e03c24", fontFamily: "monospace", whiteSpace: "pre" }}>
          {rows.map((r, i) => (
            <div key={i}>{r}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}