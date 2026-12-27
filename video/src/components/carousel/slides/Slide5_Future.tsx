import React from "react";
import { CarouselLayout, Steps } from "../CarouselLayout";

export const Slide5_Future: React.FC = () => (
  <CarouselLayout
    deck="source"
    page={5}
    eyebrow="Next steps"
    title="Connect the real source."
    description="Replace the two hard-coded rows with a weather service. Keep the call site stable as the connector grows."
  >
    <Steps
      items={[
        ["Pass options", "Use reader options for coordinates and dates."],
        ["Plan the work", "Split independent requests into partitions. Respect the service’s rate limits."],
        ["Check the schema", "Make sure each row follows the declared column order and types."],
      ]}
    />
  </CarouselLayout>
);
