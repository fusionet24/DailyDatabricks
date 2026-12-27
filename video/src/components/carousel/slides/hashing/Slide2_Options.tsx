import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide2_Options: React.FC = () => (
  <CarouselLayout
    deck="hashing"
    page={2}
    eyebrow="Choose a function"
    title="Which columns define a match?"
    description="For a row fingerprint, choose the columns explicitly. Keep their order and data types consistent across both datasets."
  >
    <Result
      columns={["Function", "Result", "Input"]}
      rows={[
        ["hash", "Integer", "Columns"],
        ["xxhash64", "Long", "Columns"],
      ]}
      highlight={1}
      note="Both functions accept multiple Spark columns directly."
    />
  </CarouselLayout>
);
