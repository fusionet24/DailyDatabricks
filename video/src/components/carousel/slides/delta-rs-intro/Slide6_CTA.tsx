import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="delta"
    title="Start with a sample."
    action="Open the delta-rs tutorial at dailydatabricks.tips and follow the bakery examples."
    checks={["Choose a small table.", "Inspect the current version.", "Read a column you recognise."]}
  />
);
