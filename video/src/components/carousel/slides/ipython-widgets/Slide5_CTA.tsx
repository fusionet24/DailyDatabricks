import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide5_CTA: React.FC = () => (
  <Recap
    deck="widgets"
    title="Try a threshold."
    action="Use the slider to change the minimum score displayed in a small local dataset."
    checks={["Choose a useful range.", "Observe changes to value.", "Replace the previous output."]}
  />
);
