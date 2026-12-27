import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide4_UseCases: React.FC = () => (
  <CarouselLayout
    deck="widgets"
    page={4}
    eyebrow="The callback"
    title="Follow one movement."
    description="Move the slider from 25 to 40. The callback receives the old and new values, then prints the new one."
  >
    <Result
      columns={["Field", "Value"]}
      rows={[
        ["change[\"old\"]", "25"],
        ["change[\"new\"]", "40"],
        ["Output", "40"],
      ]}
      highlight={1}
      note="For expensive updates, set continuous_update=False on the slider so it waits for release."
    />
  </CarouselLayout>
);
