import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide3_Advanced: React.FC = () => (
  <CarouselLayout
    deck="events"
    page={3}
    eyebrow="Register"
    title="Track one DataFrame."
    description="In a notebook with a small Spark DataFrame called df, register a callback to print the row count after successful cells."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[4, 5, 7, 8, 9]}
      code={`ip = get_ipython()

def post_counts(result):
    if result.success:
        print(df.count())

ip.events.register(
    "post_run_cell", post_counts
)`}
    />
    <Note>count() starts Spark work. Remove the callback when the check is complete.</Note>
  </CarouselLayout>
);
