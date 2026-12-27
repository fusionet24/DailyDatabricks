import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="patterns"
    title="Check the result."
    action="Reopen DeltaTable(path) and compare its rows with the snapshot at version zero."
    checks={["Croissant increased to 450.", "Baguette stayed at 255.", "Ciabatta appeared at 165."]}
  />
);
