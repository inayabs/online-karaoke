import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "linear-gradient(135deg, #09090b 0%, #f97316 48%, #fb7185 100%)",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            border: "6px solid rgba(255,255,255,0.42)",
            borderRadius: 44,
            color: "white",
            display: "flex",
            fontSize: 80,
            fontWeight: 900,
            height: 138,
            justifyContent: "center",
            letterSpacing: "-0.08em",
            lineHeight: 1,
            width: 138,
          }}
        >
          K
        </div>
      </div>
    ),
    size,
  );
}
