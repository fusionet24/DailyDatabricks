import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide2_WhatIsTellR: React.FC = () => (
  <CarouselLayout
    deck="tellr"
    page={2}
    eyebrow="What TellR does"
    title="Ask for a specific comparison."
    description="TellR is an open-source Databricks App that uses a Genie space to answer questions about your data in a slide deck."
  >
    <Steps
      items={[
        ["Question", "Which bakery products generated the most revenue last month?"],
        ["Data", "Group sales by product and check the date range."],
        ["Slide", "Show the top five products in a ranked bar chart."],
      ]}
    />
  </CarouselLayout>
);
