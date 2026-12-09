import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// Imágenes para redes e íconos: mismo criterio que el sitio (fondo claro,
// acentos rojo y mostaza del logo).
const palette = {
  background: "#fafaf9",
  card: "#ffffff",
  line: "#e7e5e4",
  accent: "#c3262d",
  accentStrong: "#e2a62b",
  text: "#1c1917",
  muted: "#57534e",
};

async function loadSvgDataUri(fileName: string) {
  const svg = await readFile(
    join(process.cwd(), "public", "brand", fileName),
    "utf8",
  );

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

type BrandImageResponseInput = {
  width: number;
  height: number;
  eyebrow?: string;
  title: string;
  description: string;
};

export async function createBrandImageResponse({
  width,
  height,
  eyebrow = siteConfig.city,
  title,
  description,
}: BrandImageResponseInput) {
  const logo = await loadSvgDataUri("logo.svg");
  const logoHeight = Math.round(height * 0.72);
  const logoWidth = Math.round(logoHeight * (2214 / 2332));

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: palette.background,
          color: palette.text,
          padding: 56,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 56,
            width: "100%",
            height: "100%",
            borderRadius: 36,
            border: `1px solid ${palette.line}`,
            background: palette.card,
            padding: "0 64px 0 48px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo}
            alt=""
            width={logoWidth}
            height={logoHeight}
            style={{ flexShrink: 0 }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              flex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 24,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: palette.accent,
                fontWeight: 700,
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 64,
                lineHeight: 1.02,
                fontWeight: 700,
                letterSpacing: -2,
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 28,
                lineHeight: 1.4,
                color: palette.muted,
              }}
            >
              {description}
            </div>
            <div
              style={{
                display: "flex",
                width: 96,
                height: 8,
                borderRadius: 999,
                background: palette.accentStrong,
                marginTop: 8,
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      width,
      height,
    },
  );
}

export async function createBrandIconResponse(width: number, height = width) {
  const logo = await loadSvgDataUri("logo-mascaras.svg");
  const inner = Math.round(width * 0.86);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: palette.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" width={inner} height={inner} />
      </div>
    ),
    {
      width,
      height,
    },
  );
}
