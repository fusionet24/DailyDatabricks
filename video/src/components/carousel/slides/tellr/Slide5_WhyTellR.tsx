import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide5_WhyTellR: React.FC = () => (
  <CarouselLayout
    deck="tellr"
    page={5}
    eyebrow="Review"
    title="Check the numbers first."
    description="Compare a sample of the generated chart with a query against the same period. These figures illustrate the check."
  >
    <Result
      columns={["Product", "Query", "Slide"]}
      rows={[
        ["Croissant", "450", "450"],
        ["Baguette", "270", "270"],
        ["Ciabatta", "165", "165"],
      ]}
      highlight={1}
      note="Also compare currency, date boundaries and filters. Matching totals can hide a different selection."
    />
  </CarouselLayout>
);
