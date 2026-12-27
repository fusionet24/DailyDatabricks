import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide4_WhenToUse: React.FC = () => (
  <CarouselLayout
    deck="delta"
    page={4}
    eyebrow="Where it fits"
    title="Keep local work small."
    description="Before loading a whole table, check whether the result fits in memory and whether the reader supports the table’s features."
  >
    <Steps
      items={[
        ["Local development", "Inspect one partition or a small test fixture."],
        ["Continuous integration", "Compare a schema with the expected columns."],
        ["A small service", "Read only the fields needed for a response."],
      ]}
    />
  </CarouselLayout>
);
