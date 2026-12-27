import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide3_StandardMode: React.FC = () => (
  <CarouselLayout
    deck="serverless"
    page={3}
    eyebrow="Performance"
    title="Match the mode to the deadline."
    description="For serverless jobs and pipelines, compare run cost and end-to-end time on the same data."
  >
    <Result
      columns={["Need", "Mode to test"]}
      rows={[
        ["Flexible start", "Standard"],
        ["Fast feedback", "Performance-optimised"],
      ]}
      highlight={0}
      note="Allow for startup time as well as query execution. Check that the job still meets its deadline."
    />
  </CarouselLayout>
);
