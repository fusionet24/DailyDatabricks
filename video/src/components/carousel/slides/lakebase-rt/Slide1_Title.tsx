import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { CAROUSEL_COLORS } from "../../../../lib/constants";
import { FONTS } from "../../../../lib/fonts";

export const Slide1_Title: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: CAROUSEL_COLORS.bgRed,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <h3
        style={{
          color: CAROUSEL_COLORS.textWhite,
          fontSize: 34,
          fontFamily: FONTS.display,
          fontWeight: 400,
          textTransform: "uppercase",
          letterSpacing: 4,
          margin: 0,
          marginBottom: 12,
        }}
      >
        LAKEHOUSE//RT FOR LAKEBASE &middot; BETA DEC 2026
      </h3>

      <h1
        style={{
          color: CAROUSEL_COLORS.textWhite,
          fontSize: 118,
          fontFamily: FONTS.display,
          fontWeight: 700,
          textTransform: "uppercase",
          margin: 0,
          lineHeight: 0.95,
          textAlign: "center",
          marginBottom: 36,
        }}
      >
        ONE ENDPOINT.
        <br />
        BOTH STACKS.
      </h1>

      <p
        style={{
          color: CAROUSEL_COLORS.textWhite,
          fontSize: 30,
          fontFamily: FONTS.body,
          fontWeight: 400,
          margin: 0,
          textAlign: "center",
          lineHeight: 1.4,
          maxWidth: 1150,
        }}
      >
        Query live Postgres rows and Delta tables in the same SQL statement,
        without a pipeline and without touching OLTP performance.
      </p>

      <div
        style={{
          marginTop: 44,
          backgroundColor: CAROUSEL_COLORS.cardBg,
          borderRadius: 14,
          padding: "18px 40px",
          fontFamily: FONTS.code,
          fontSize: 32,
          color: CAROUSEL_COLORS.bgRed,
          fontWeight: 700,
          boxShadow: "0px 16px 40px rgba(0,0,0,0.22)",
        }}
      >
        SELECT * FROM lakebase_shop.public.orders
      </div>

      <div style={{ position: "absolute", bottom: 30, left: 40 }}>
        <Img src={staticFile("databricks-news-white.png")} style={{ height: 40 }} />
      </div>

      <div
        style={{
          position: "absolute",
          right: 30,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        <svg width="50" height="50" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
