import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CAROUSEL_COLORS } from "../../../../lib/constants";
import { FONTS } from "../../../../lib/fonts";
import { Banner, Column, SidebarTitle, SlideHeading } from "./shared";

const steps = [
  {
    icon: "\u{1F5C4}\u{FE0F}",
    title: "Read the columnar copy",
    text: "Lakebase keeps table data in object storage. Lakehouse//RT reads most of it from there.",
  },
  {
    icon: "\u{1F4CD}",
    title: "Ask Postgres one question",
    text: "What is the current LSN? That is the only thing it asks your OLTP database.",
  },
  {
    icon: "\u{1F500}",
    title: "Merge the newest changes",
    text: "Recent changes are merged in, so you get a consistent snapshot as of right now.",
  },
];

export const Slide3_HowItWorks: React.FC = () => (
  <CarouselLayout
    showSidebar
    sidebarContent={<SidebarTitle lines={["HOW", "IT", "WORKS"]} />}
    pageNumber="3/6"
  >
    <Column>
      <SlideHeading>LTAP: NO PIPELINE, NO SECOND COPY</SlideHeading>
      <div style={{ display: "flex", gap: 18 }}>
        {steps.map((s, i) => (
          <div
            key={s.title}
            style={{
              flex: 1,
              backgroundColor: "#F5F5F5",
              borderRadius: 16,
              padding: "26px 22px",
              borderTop: `5px solid ${CAROUSEL_COLORS.bgRed}`,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 34, lineHeight: 1 }}>{s.icon}</span>
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 18,
                fontWeight: 700,
                color: CAROUSEL_COLORS.bgRed,
                letterSpacing: 1,
              }}
            >
              STEP {i + 1}
            </span>
            <span style={{ fontFamily: FONTS.body, fontSize: 23, fontWeight: 700, color: CAROUSEL_COLORS.textBlack, lineHeight: 1.2 }}>
              {s.title}
            </span>
            <span style={{ fontFamily: FONTS.body, fontSize: 18, color: "#555555", lineHeight: 1.4 }}>
              {s.text}
            </span>
          </div>
        ))}
      </div>
      <Banner icon={"\u{26A1}"}>
        Databricks reports 18x faster on average than running the same
        analytical queries on Postgres, and over 100x on some.
      </Banner>
    </Column>
  </CarouselLayout>
);
