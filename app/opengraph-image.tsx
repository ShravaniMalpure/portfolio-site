import { ImageResponse } from "next/og";
import { SITE } from "@/lib/data";

export const alt = `${SITE.name}, Data Analyst portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0b1726", color: "#fff" }}>
        <div style={{ fontSize: 34, color: "#5eead4" }}>{SITE.role}</div>
        <div style={{ fontSize: 88, marginTop: 16 }}>{SITE.name}</div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#b6c2d4" }}>Excel · SQL · Power BI · Data Visualization</div>
      </div>
    ),
    size,
  );
}
