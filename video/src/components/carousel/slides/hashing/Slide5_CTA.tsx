import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide5_CTA: React.FC = () => (
  <Recap
    deck="hashing"
    title="Make the key explicit."
    action="Run the example on a small sample with one known duplicate."
    checks={["Fix the column order.", "Group possible matches.", "Compare the original values."]}
  />
);
