import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CAROUSEL_COLORS } from "../../../../lib/constants";
import { FONTS } from "../../../../lib/fonts";
import { CarouselCodeBlock, Comment, Keyword, Plain, Str } from "../../CarouselCodeBlock";
import { Column, SidebarTitle, SlideHeading } from "./shared";

const lines = [
  { lineNumber: 1, content: <Comment>-- Real-Time SQL warehouse. One query, two worlds.</Comment> },
  {
    lineNumber: 2,
    content: (
      <>
        <Keyword>SELECT</Keyword>
        <Plain> c.segment, </Plain>
        <Keyword>count</Keyword>
        <Plain>(*) </Plain>
        <Keyword>AS</Keyword>
        <Plain> orders, </Plain>
        <Keyword>sum</Keyword>
        <Plain>(o.amount) </Plain>
        <Keyword>AS</Keyword>
        <Plain> revenue</Plain>
      </>
    ),
  },
  {
    lineNumber: 3,
    content: (
      <>
        <Keyword>FROM</Keyword>
        <Plain> lakebase_shop.public.orders </Plain>
        <Keyword>AS</Keyword>
        <Plain> o </Plain>
        <Comment>{"   -- live Postgres"}</Comment>
      </>
    ),
  },
  {
    lineNumber: 4,
    content: (
      <>
        <Keyword>JOIN</Keyword>
        <Plain> main.dailydatabricks.customers </Plain>
        <Keyword>AS</Keyword>
        <Plain> c </Plain>
        <Comment>{"-- Delta"}</Comment>
      </>
    ),
  },
  {
    lineNumber: 5,
    content: (
      <>
        <Plain>{"  "}</Plain>
        <Keyword>USING</Keyword>
        <Plain> (customer_id)</Plain>
      </>
    ),
  },
  {
    lineNumber: 6,
    content: (
      <>
        <Keyword>WHERE</Keyword>
        <Plain> o.status &lt;&gt; </Plain>
        <Str>'cancelled'</Str>
      </>
    ),
  },
  {
    lineNumber: 7,
    content: (
      <>
        <Keyword>GROUP BY ALL ORDER BY</Keyword>
        <Plain> revenue </Plain>
        <Keyword>DESC</Keyword>
        <Plain>;</Plain>
      </>
    ),
  },
];

export const Slide4_Query: React.FC = () => (
  <CarouselLayout
    showSidebar
    sidebarContent={<SidebarTitle lines={["THE", "QUERY"]} />}
    pageNumber="4/6"
  >
    <Column>
      <SlideHeading>REGISTER IT IN UNITY CATALOG. THEN JUST JOIN.</SlideHeading>
      <CarouselCodeBlock lines={lines} />
      <div style={{ marginTop: 26, display: "flex", gap: 16 }}>
        {[
          { label: "LAKEBASE AUTOSCALING, PG 16-18", icon: "\u{1F418}" },
          { label: "CATALOG TYPE: LAKEBASE POSTGRES", icon: "\u{1F4DA}" },
          { label: "REAL-TIME SQL WAREHOUSE", icon: "\u{26A1}" },
        ].map((p) => (
          <div
            key={p.label}
            style={{
              flex: 1,
              backgroundColor: "#F5F5F5",
              borderRadius: 12,
              padding: "16px 18px",
              borderLeft: `5px solid ${CAROUSEL_COLORS.bgRed}`,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 24, lineHeight: 1 }}>{p.icon}</span>
            <span
              style={{
                color: CAROUSEL_COLORS.textBlack,
                fontFamily: FONTS.display,
                fontSize: 17,
                fontWeight: 600,
                letterSpacing: 0.5,
              }}
            >
              {p.label}
            </span>
          </div>
        ))}
      </div>
    </Column>
  </CarouselLayout>
);
