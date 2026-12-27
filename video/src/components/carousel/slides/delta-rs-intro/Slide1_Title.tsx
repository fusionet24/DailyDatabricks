import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://delta-io.github.io/delta-rs/latest/api/delta_table/
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="delta"
    eyebrow="Python library"
    title="Read Delta"
    accent="without Spark"
    description="Use the deltalake Python package to inspect a table from a laptop or a small test job."
    layers={["Python", "Rust core", "Delta"]}
  />
);
