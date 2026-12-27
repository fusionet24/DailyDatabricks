import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="engines"
    title="Check the fit."
    action="Run the smallest representative read first. Compare the output, memory use and elapsed time."
    checks={["Can the reader open this table?", "Will the result fit in memory?", "Do you need distributed execution?"]}
  />
);
