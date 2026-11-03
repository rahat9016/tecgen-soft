import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * 1200×630 social card in the agency's dark look. Rendered at build time, so text sticks to
 * Latin script (the bundled OG font has no Bengali glyphs).
 */
export async function renderAgencyOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  const logo = await readFile(
    join(process.cwd(), "public/tecgen-logo.png"),
    "base64"
  );

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        color: "#ffffff",
        backgroundColor: "#0a0a0a",
        backgroundImage:
          "radial-gradient(ellipse 80% 70% at 50% -10%, rgba(61,46,249,0.45), transparent 70%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
        <img
          src={`data:image/png;base64,${logo}`}
          width={77}
          height={50}
          alt=""
        />
        <div
          style={{
            display: "flex",
            marginLeft: 20,
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          Tecgen
          <span style={{ marginLeft: 12, color: "#8F87FF" }}>Soft</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 28, color: "#a5b4fc" }}>{eyebrow}</div>
        <div
          style={{
            marginTop: 18,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -1.5,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 26, fontSize: 32, color: "#a3a3a3" }}>
          {subtitle}
        </div>
      </div>
    </div>,
    OG_SIZE
  );
}
