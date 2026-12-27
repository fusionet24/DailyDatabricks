import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://delta-io.github.io/delta-rs/latest/usage/writing/
// https://delta-io.github.io/delta-rs/latest/api/delta_table/
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="patterns"
    eyebrow="Python + Arrow"
    title="One table,"
    accent="four recipes"
    description="Create a small bakery sales table, filter the rows, inspect a version and merge a delivery."
    layers={["Write", "Read", "Merge"]}
  />
);
