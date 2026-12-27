import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide4_TimeTravel: React.FC = () => (
  <CarouselLayout
    deck="patterns"
    page={4}
    eyebrow="Time travel"
    title="Pin the first version."
    description="Version zero gives you the original rows while the log and files for that snapshot are still available."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[1, 4]}
      code={`first = DeltaTable(path, version=0)
print(first.to_pandas())

for change in dt.history():
    print(change["version"],
          change["operation"])`}
    />
    <Note>After the merge, run this again to compare the original rows with the latest version.</Note>
  </CarouselLayout>
);
