import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide5_CTA: React.FC = () => (
  <Recap
    deck="windows"
    title="Change the partition."
    action="Add a store column and group the window by product and store. Check how both metrics change."
    checks={["Keep the original row count.", "Check one product in two stores.", "Compare SQL and PySpark results."]}
  />
);
