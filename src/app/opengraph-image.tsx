import { ImageResponse } from "next/og";

export const alt = "Anisha Foundation";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#58122E", // --wine background
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#F8F4F4", // --paper
          padding: 80,
          border: "4px solid #8E1F47", // --rose border
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontFamily: "serif", // Newsreader fallback
            fontWeight: 300,
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Anisha Foundation
        </div>
        <div
          style={{
            height: 1,
            width: 160,
            background: "#DCCFD3", // --rule
            marginBottom: 24,
          }}
        />
        <div
          style={{
            fontSize: 24,
            fontFamily: "sans-serif", // Mukta fallback
            fontWeight: 500,
            letterSpacing: "0.15em",
            color: "#DCCFD3", // --rule
            textTransform: "uppercase",
          }}
        >
          Her Ideals · Our Mission
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
