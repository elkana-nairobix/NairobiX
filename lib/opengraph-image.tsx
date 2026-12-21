import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const markData = await readFile(join(process.cwd(), "app/icon.png"));
const markSrc = `data:image/png;base64,${markData.toString("base64")}`;

export function createOpenGraphImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#0b0b0d",
          color: "#ffffff",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-180px",
            width: "620px",
            height: "620px",
            borderRadius: "999px",
            border: "100px solid rgba(249,115,22,0.12)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", width: "820px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "54px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} alt="" width={64} height={64} style={{ borderRadius: "12px" }} />
            <div style={{ display: "flex", fontSize: "30px", fontWeight: 700 }}>NairobiX</div>
          </div>
          <div
            style={{
              fontSize: "20px",
              letterSpacing: "5px",
              color: "#F97316",
              textTransform: "uppercase",
              marginBottom: "18px",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ fontSize: "62px", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-2px" }}>{title}</div>
          <div
            style={{
              marginTop: "28px",
              width: "76px",
              height: "5px",
              backgroundColor: "#F97316",
              borderRadius: "999px",
            }}
          />
          <div style={{ marginTop: "24px", fontSize: "24px", color: "#B7BBC3" }}>{subtitle}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
