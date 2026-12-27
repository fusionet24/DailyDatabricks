import React from "react";
import { Recap } from "../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="source"
    title="Test the reader first."
    action="Try the three code samples in order in one Spark 4 session."
    checks={["Register the Weather class.", "Load the weather format.", "Check for two rows and two columns."]}
  />
);
