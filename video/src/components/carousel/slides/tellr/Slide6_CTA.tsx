import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="tellr"
    title="Make it repeatable."
    action="Refine the prompt after the first review. Save the profile and test it with the next reporting period."
    checks={["Verify the source query.", "Check the axis labels and units.", "Review the exported HTML or PDF."]}
  />
);
