import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// Route metadata for the generated Open Graph card.
export const alt = `${profile.name} · ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Night theme tokens, mirrored from globals.css (Satori can't read CSS variables).
const BG = "#0e1116";
const INK = "#eef1f5";
const SECONDARY = "#b3bcc8";
const MUTED = "#8a94a3";
const LINE = "#e8ecf1";
const BRANCHES = ["#ff5148", "#ffb81c", "#4d8dff", "#22c77a"];

/**
 * Share card, 1200x630, generated at build time: the name, a short metro line
 * (the white main line, one segment per branch colour, an open station at the
 * end), then the headline, role and location. Uses only the default embedded
 * font and flexbox layouts, per the `next/og` (Satori) constraints.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          backgroundColor: BG,
        }}
      >
        <div
          style={{
            display: "flex",
            color: INK,
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          {profile.name}
        </div>

        <div style={{ display: "flex", alignItems: "center", marginTop: 40 }}>
          <div
            style={{
              display: "flex",
              width: 240,
              height: 14,
              borderRadius: 7,
              backgroundColor: LINE,
            }}
          />
          {BRANCHES.map((color) => (
            <div
              key={color}
              style={{
                display: "flex",
                width: 92,
                height: 14,
                marginLeft: 12,
                borderRadius: 7,
                backgroundColor: color,
              }}
            />
          ))}
          <div
            style={{
              display: "flex",
              width: 36,
              height: 36,
              marginLeft: 14,
              borderRadius: 18,
              border: `6px solid ${LINE}`,
              backgroundColor: BG,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            color: INK,
            fontSize: 42,
            fontWeight: 700,
            marginTop: 40,
          }}
        >
          {profile.headline}
        </div>

        <div
          style={{
            display: "flex",
            color: SECONDARY,
            fontSize: 30,
            lineHeight: 1.3,
            marginTop: 10,
            maxWidth: 1000,
          }}
        >
          {profile.role}
        </div>

        <div
          style={{
            display: "flex",
            color: MUTED,
            fontSize: 26,
            marginTop: 14,
          }}
        >
          {profile.location}
        </div>
      </div>
    ),
    { ...size },
  );
}
