import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide3_KeyFeatures: React.FC = () => (
  <CarouselLayout
    deck="tellr"
    page={3}
    eyebrow="A profile"
    title="Reuse the setup."
    description="A profile keeps the data source, visual style and prompt together. Start with one repeatable report."
  >
    <Result
      columns={["Setting", "Example"]}
      rows={[
        ["Genie space", "Bakery sales"],
        ["Slide style", "Monthly review"],
        ["Deck prompt", "Rank by revenue"],
      ]}
      highlight={2}
      note="TellR uses the profile when it generates the deck. Check the query and chart before sharing."
    />
  </CarouselLayout>
);
