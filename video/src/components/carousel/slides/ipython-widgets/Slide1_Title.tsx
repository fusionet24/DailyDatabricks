import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://docs.databricks.com/aws/en/notebooks/ipywidgets
// https://ipywidgets.readthedocs.io/en/latest/examples/Widget%20Events.html
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="widgets"
    eyebrow="Interactive controls"
    title="Give a notebook"
    accent="a slider"
    description="Use an IPython widget to change an input and see its effect without editing the cell."
    layers={["Value", "Callback", "Output"]}
  />
);
