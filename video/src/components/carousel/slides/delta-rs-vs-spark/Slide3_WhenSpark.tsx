import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide3_WhenSpark: React.FC = () => (
  <CarouselLayout
    deck="engines"
    page={3}
    eyebrow="Spark"
    title="When one machine is tight."
    description="Choose Spark when the workload needs distributed compute or an existing Spark pipeline already does most of the work."
  >
    <Steps
      items={[
        ["Large joins", "Distribute records by join key."],
        ["Heavy transforms", "Spread large scans and aggregations across workers."],
        ["Streaming", "Keep checkpointing and updates in Structured Streaming."],
      ]}
    />
  </CarouselLayout>
);
