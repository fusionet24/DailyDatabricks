import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide4_WhenDeltaRS: React.FC = () => (
  <CarouselLayout
    deck="engines"
    page={4}
    eyebrow="delta-rs"
    title="When a small process is enough."
    description="A local process can handle a narrow read or a quick schema check without starting a Spark cluster."
  >
    <Steps
      items={[
        ["Local tests", "Prepare a tiny Delta fixture for a unit test."],
        ["Build checks", "Look up the latest schema in a CI job."],
        ["Light reads", "Select only the columns your service needs."],
      ]}
    />
  </CarouselLayout>
);
