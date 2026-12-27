import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide3_KeyFeatures: React.FC = () => (
  <CarouselLayout
    deck="delta"
    page={3}
    eyebrow="Operations"
    title="Pick the right call."
    description="Start with a table handle named dt. Read data, inspect a snapshot or prepare a change."
  >
    <Result
      columns={["Goal", "Python API"]}
      rows={[
        ["Read rows", "dt.to_pandas()"],
        ["Get version", "dt.version()"],
        ["See commits", "dt.history()"],
        ["Merge data", "dt.merge(…)"],
      ]}
      highlight={2}
      note="Use write_deltalake() to create a new table."
    />
  </CarouselLayout>
);
