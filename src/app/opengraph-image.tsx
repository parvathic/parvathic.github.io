import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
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
          background: "#0a0a0f",
          color: "#e4e4e7",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#4ade80",
            marginBottom: 24,
          }}
        >
          $ whoami
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#fafafa",
            marginBottom: 20,
          }}
        >
          Parvathi Chandrasekhar
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 38,
            color: "#22d3ee",
            marginBottom: 40,
          }}
        >
          Senior Backend Software Engineer_
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#71717a",
          }}
        >
          7+ years · Broadcom & VMware · Python backends · AI agents
        </div>
      </div>
    ),
    { ...size }
  );
}
