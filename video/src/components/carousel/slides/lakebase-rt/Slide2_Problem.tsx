import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CAROUSEL_COLORS } from "../../../../lib/constants";
import { FONTS } from "../../../../lib/fonts";
import { Banner, Column, SidebarTitle, SlideHeading } from "./shared";

const options = [
  {
    title: "Query Postgres directly",
    cost: "Dashboards fight checkout for CPU and I/O. One lunchtime full scan and p99 latency goes vertical.",
  },
  {
    title: "Copy it into the lakehouse",
    cost: "CDC, a pipeline, a landing table, a schedule. The numbers are stale and you own one more 3am page.",
  },
];

export const Slide2_Problem: React.FC = () => (
  <CarouselLayout
    showSidebar
    sidebarContent={<SidebarTitle lines={["THE", "PROBLEM"]} />}
    pageNumber="2/6"
  >
    <Column>
      <SlideHeading>LIVE APP DATA. TWO BAD OPTIONS.</SlideHeading>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {options.map((o, i) => (
          <div
            key={o.title}
            style={{
              backgroundColor: "#F5F5F5",
              borderRadius: 14,
              padding: "24px 26px",
              borderLeft: `5px solid ${CAROUSEL_COLORS.bgRed}`,
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                flexShrink: 0,
                borderRadius: "50%",
                backgroundColor: CAROUSEL_COLORS.iconBgBlack,
                color: CAROUSEL_COLORS.textWhite,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.display,
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {i + 1}
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 26,
                  fontWeight: 700,
                  color: CAROUSEL_COLORS.textBlack,
                  marginBottom: 6,
                }}
              >
                {o.title}
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 20, color: "#555555", lineHeight: 1.35 }}>
                {o.cost}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Banner icon={"\u{2696}\u{FE0F}"}>
        Fresh or safe: until now you picked one. Analysts got stale data, or
        your customers got a slower app.
      </Banner>
    </Column>
  </CarouselLayout>
);
