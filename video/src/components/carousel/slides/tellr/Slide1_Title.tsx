import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// site/Tutorials/TellR-GettingStarted/index.qmd
// https://github.com/robertwhiffin/ai-slide-generator
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="tellr"
    eyebrow="Databricks Apps"
    title="From Genie"
    accent="to slides"
    description="Give TellR a question, a Genie space and a slide style. Review the result against the underlying data."
    layers={["Question", "Genie", "Slides"]}
  />
);
