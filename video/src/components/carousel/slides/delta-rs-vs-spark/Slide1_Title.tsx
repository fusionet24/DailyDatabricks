import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://github.com/delta-io/delta-rs
// https://spark.apache.org/docs/latest/cluster-overview.html
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="engines"
    eyebrow="Choosing an engine"
    title="Spark or"
    accent="delta-rs?"
    description="Decide where the work should run by looking at the data size, the operation and the table features."
    layers={["Data size", "Workload", "Engine"]}
  />
);
