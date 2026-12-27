import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://spark.apache.org/docs/latest/api/sql/hash-functions/
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="hashing"
    eyebrow="PySpark functions"
    title="Spot possible"
    accent="duplicates"
    description="Use a row fingerprint to find candidates, then compare the original values before dropping rows."
    layers={["Columns", "Hash", "Compare"]}
  />
);
