import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide5_Together: React.FC = () => (
  <CarouselLayout
    deck="engines"
    page={5}
    eyebrow="A mixed workload"
    title="Write once. Read selectively."
    description="A Spark job prepares a daily summary. A Python service needs just one region from that summary."
  >
    <Result
      columns={["Stage", "Tool", "Result"]}
      rows={[
        ["Aggregate", "Spark", "Daily sales"],
        ["Store", "Delta", "Snapshot"],
        ["Filter", "delta-rs", "One region"],
      ]}
      highlight={1}
      note="Use a storage location and access model that both readers support."
    />
  </CarouselLayout>
);
