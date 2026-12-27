import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide4_Benefits: React.FC = () => (
  <CarouselLayout
    deck="windows"
    page={4}
    eyebrow="The result"
    title="Keep every sale."
    description="Tea has two sales, 10 and 30. Both rows show the same total of 40 and mean of 20. Coffee forms its own partition."
  >
    <Result
      columns={["Product", "Amount", "Total", "Avg"]}
      rows={[
        ["Tea", "10", "40", "20"],
        ["Tea", "30", "40", "20"],
        ["Coffee", "12", "12", "12"],
      ]}
      highlight={1}
      note="A grouped aggregate would return only one row for Tea. The window keeps both."
    />
  </CarouselLayout>
);
