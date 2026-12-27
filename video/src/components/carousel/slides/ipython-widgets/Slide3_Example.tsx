import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide3_Example: React.FC = () => (
  <CarouselLayout
    deck="widgets"
    page={3}
    eyebrow="Observe"
    title="Listen for a new value."
    description="Display a slider next to an output area. When the value changes, replace the previous number in that area."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[8, 10, 12]}
      code={`import ipywidgets as w
from IPython.display import display

slider = w.IntSlider(min=0, max=100)
out = w.Output()

def changed(change):
    out.clear_output(wait=True)
    with out:
        print(change["new"])

slider.observe(changed, names="value")
display(slider, out)`}
    />
  </CarouselLayout>
);
