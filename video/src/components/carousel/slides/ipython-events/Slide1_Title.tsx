import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://ipython.readthedocs.io/en/stable/config/callbacks.html
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="events"
    eyebrow="Notebook callbacks"
    title="Run code"
    accent="around a cell"
    description="Register a callback once and use it to track interactive cells in an IPython session."
    layers={["Before", "Cell", "After"]}
  />
);
