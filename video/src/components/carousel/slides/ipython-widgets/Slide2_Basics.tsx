import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide2_Basics: React.FC = () => (
  <CarouselLayout
    deck="widgets"
    page={2}
    eyebrow="Input types"
    title="Match the widget to the choice."
    description="In a notebook that supports ipywidgets, start with a control that limits the input to meaningful values."
  >
    <Result
      columns={["Choice", "Widget"]}
      rows={[
        ["Whole number", "IntSlider"],
        ["One category", "Dropdown"],
        ["On or off", "Checkbox"],
        ["Show a result", "Output"],
      ]}
      highlight={0}
    />
  </CarouselLayout>
);
