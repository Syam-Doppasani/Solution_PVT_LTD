import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt = "WhiteSea Labs — Engineered Software & AI Solutions";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0C",
          padding: "60px 70px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          color: "#ffffff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow Effects */}
        <div
          style={{
            position: "absolute",
            top: "-150px",
            right: "-100px",
            width: "550px",
            height: "550px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(245, 158, 11, 0.12) 50%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Top Bar: Brand & Category Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #2563EB, #0F2747)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#FFFFFF",
                fontSize: "26px",
                fontWeight: 900,
              }}
            >
              W
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                }}
              >
                WhiteSea Labs
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#94A3B8",
                }}
              >
                Engineered Software & AI Systems
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              fontSize: "13px",
              color: "#34D399",
              fontFamily: "monospace",
            }}
          >
            ● 99.98% High-Availability Architecture
          </div>
        </div>

        {/* Center Main Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            What can we build <br />
            <span
              style={{
                color: "#38BDF8",
              }}
            >
              for your business?
            </span>
          </div>

          <div
            style={{
              fontSize: "22px",
              color: "#CBD5E1",
              lineHeight: 1.45,
              fontWeight: 400,
            }}
          >
            Custom Web Applications · Business Automation · AI Systems · Mobile Engineering · Cloud Infrastructure
          </div>
        </div>

        {/* Bottom Bar: Capabilities & Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "22px",
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span style={{ fontSize: "14px", color: "#94A3B8" }}>
              ✓ 100% Owned Source Code
            </span>
            <span style={{ fontSize: "14px", color: "#94A3B8" }}>
              ✓ Mutual NDA & Strict Confidentiality
            </span>
            <span style={{ fontSize: "14px", color: "#94A3B8" }}>
              ✓ Direct Engineering Partnership
            </span>
          </div>

          <span
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#38BDF8",
              fontFamily: "monospace",
            }}
          >
            https://whitesealabs.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
