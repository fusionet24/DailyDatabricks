import React from "react";
import { CAROUSEL_COLORS } from "../../../../lib/constants";
import { FONTS } from "../../../../lib/fonts";

export const SidebarTitle: React.FC<{ lines: string[]; size?: number }> = ({
  lines,
  size = 78,
}) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
    <h2
      style={{
        color: CAROUSEL_COLORS.textWhite,
        fontSize: size,
        fontFamily: FONTS.display,
        fontWeight: 700,
        textTransform: "uppercase",
        margin: 0,
        lineHeight: 0.95,
      }}
    >
      {lines.map((l, i) => (
        <React.Fragment key={l}>
          {i > 0 && <br />}
          {l}
        </React.Fragment>
      ))}
    </h2>
  </div>
);

export const SlideHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2
    style={{
      color: CAROUSEL_COLORS.bgRed,
      fontSize: 38,
      fontFamily: FONTS.display,
      fontWeight: 700,
      textTransform: "uppercase",
      margin: 0,
      marginBottom: 26,
      textAlign: "center",
    }}
  >
    {children}
  </h2>
);

export const Column: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      paddingBottom: 50,
    }}
  >
    {children}
  </div>
);

export const Banner: React.FC<{ icon: string; children: React.ReactNode }> = ({
  icon,
  children,
}) => (
  <div
    style={{
      marginTop: 26,
      backgroundColor: CAROUSEL_COLORS.bgRed,
      borderRadius: 14,
      padding: "22px 28px",
      display: "flex",
      alignItems: "center",
      gap: 20,
    }}
  >
    <span style={{ fontSize: 34, lineHeight: 1 }}>{icon}</span>
    <span
      style={{
        color: CAROUSEL_COLORS.textWhite,
        fontFamily: FONTS.body,
        fontSize: 23,
        fontWeight: 600,
        lineHeight: 1.35,
      }}
    >
      {children}
    </span>
  </div>
);
