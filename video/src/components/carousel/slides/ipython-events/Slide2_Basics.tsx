import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide2_Basics: React.FC = () => (
  <CarouselLayout
    deck="events"
    page={2}
    eyebrow="The lifecycle"
    title="Choose the right hook."
    description="Use the cell events for interactive work. Each callback gets a different object, depending on when it runs."
  >
    <Result
      columns={["Event", "Argument"]}
      rows={[
        ["pre_run_cell", "ExecutionInfo"],
        ["post_run_cell", "ExecutionResult"],
      ]}
      highlight={1}
      note="The broader pre_execute and post_execute events take no arguments."
    />
  </CarouselLayout>
);
