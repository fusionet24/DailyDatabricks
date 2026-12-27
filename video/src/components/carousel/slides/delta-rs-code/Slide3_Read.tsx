import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide3_Read: React.FC = () => (
  <CarouselLayout
    deck="patterns"
    page={3}
    eyebrow="Read"
    title="Filter before loading."
    description="Pass the filter to the reader. File statistics can help it skip files with no matching rows."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[5]}
      code={`from deltalake import DeltaTable

dt = DeltaTable(path)
filtered = dt.to_pandas(
    filters=[("revenue", ">", 300)]
)
print(filtered)`}
    />
    <Note>Only Croissant clears the threshold, with revenue of 360.</Note>
  </CarouselLayout>
);
