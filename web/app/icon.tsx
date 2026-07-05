import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 30% 30%, #fb923c 0%, #f97316 38%, #18181b 100%)",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            border: "10px solid rgba(255,255,255,0.32)",
            borderRadius: 128,
            color: "white",
            display: "flex",
            fontSize: 198,
            fontWeight: 900,
            height: 328,
            justifyContent: "center",
            letterSpacing: "-0.08em",
            lineHeight: 1,
            textShadow: "0 20px 60px rgba(0,0,0,0.35)",
            width: 328,
          }}
        >
          K
        </div>
      </div>
    ),
    size,
  );
}
