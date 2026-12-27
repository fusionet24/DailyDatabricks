import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide2_Architecture: React.FC = () => (
  <CarouselLayout
    deck="engines"
    page={2}
    eyebrow="Architecture"
    title="Where does the work run?"
    description="Spark can distribute a plan across a cluster. A typical delta-rs Python job runs in one process on one machine."
  >
    <Result
      columns={["Layer", "Spark", "delta-rs"]}
      rows={[
        ["Runtime", "JVM", "Rust"],
        ["Execution", "Distributed", "Local"],
        ["Storage", "Delta", "Delta"],
      ]}
      highlight={2}
      note="Both can read compatible Delta tables. Verify support for the features your table uses."
    />
  </CarouselLayout>
);
