import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CAROUSEL_COLORS } from "../../../../lib/constants";
import { FONTS } from "../../../../lib/fonts";
import { Column, SidebarTitle, SlideHeading } from "./shared";

const rules = [
  { icon: "\u{1F4D6}", title: "Read-only", description: "SELECT and CTAS. Writes still go through Postgres." },
  { icon: "\u{1F9EC}", title: "Mind your types", description: "No jsonb, arrays, enums, interval or vector columns yet." },
  { icon: "\u{1F6AB}", title: "Tables, not views", description: "Views, partitioned parents and foreign tables aren't readable." },
  { icon: "\u{1F50D}", title: "No Postgres indexes", description: "Queries scan. Optimised for projects up to 1 TB." },
  { icon: "\u{1F33F}", title: "One branch", description: "Register one database, usually on production." },
  { icon: "\u{23F1}\u{FE0F}", title: "Interactive only", description: "2-minute query cap. No Genie or Jobs support yet." },
];

export const Slide5_WatchFor: React.FC = () => (
  <CarouselLayout
    showSidebar
    sidebarContent={<SidebarTitle lines={["WATCH", "FOR"]} size={72} />}
    pageNumber="5/6"
  >
    <Column>
      <SlideHeading>IT'S A BETA. SIX THINGS TO KNOW.</SlideHeading>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
        {rules.map((rule) => (
          <div
            key={rule.title}
            style={{
              width: "calc(50% - 9px)",
              backgroundColor: "#F5F5F5",
              borderRadius: 16,
              padding: "24px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              borderLeft: `5px solid ${CAROUSEL_COLORS.bgRed}`,
            }}
          >
            <span style={{ fontSize: 30, lineHeight: 1 }}>{rule.icon}</span>
            <span style={{ color: CAROUSEL_COLORS.textBlack, fontSize: 22, fontFamily: FONTS.body, fontWeight: 700, lineHeight: 1.2 }}>
              {rule.title}
            </span>
            <span style={{ color: "#555555", fontSize: 17, fontFamily: FONTS.body, fontWeight: 400, lineHeight: 1.35 }}>
              {rule.description}
            </span>
          </div>
        ))}
      </div>
    </Column>
  </CarouselLayout>
);
