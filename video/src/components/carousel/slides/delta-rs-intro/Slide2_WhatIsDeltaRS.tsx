import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide2_WhatIsDeltaRS: React.FC = () => (
  <CarouselLayout
    deck="delta"
    page={2}
    eyebrow="How it works"
    title="One local process."
    description="The Python package wraps a Rust implementation of the Delta Lake protocol. You can use it without a JVM."
  >
    <Steps
      items={[
        ["Python", "Open a table by its storage path."],
        ["delta-rs", "Read the transaction log to find the files in a snapshot."],
        ["Arrow", "Load selected rows into an Arrow table or a pandas DataFrame."],
      ]}
    />
  </CarouselLayout>
);
