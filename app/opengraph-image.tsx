import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}. ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 80,
        background: "#0b0a0c",
        color: "#f3eff2",
      }}
    >
      <div style={{ fontSize: 132, letterSpacing: -4 }}>{site.name}</div>
      <div style={{ fontSize: 40, marginTop: 20, color: "#aaa3ad" }}>{site.role}</div>
      <div style={{ width: 200, height: 10, marginTop: 52, background: "#ff8a70" }} />
    </div>,
    size,
  );
}
