import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide4_Benefits: React.FC = () => (
  <CarouselLayout
    deck="events"
    page={4}
    eyebrow="Practical uses"
    title="Keep callbacks cheap."
    description="Use a callback for one small task that would otherwise get repeated in lots of notebook cells."
  >
    <Steps
      items={[
        ["Logging", "Capture whether a cell succeeded. Avoid logging raw cell contents."],
        ["Validation", "Check a known DataFrame’s column names without counting its rows."],
        ["Timing", "Capture a start time before execution and a finish time afterwards."],
      ]}
    />
  </CarouselLayout>
);
