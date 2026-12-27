import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide5_CTA: React.FC = () => (
  <Recap
    deck="events"
    title="Clean up the hook."
    action={"Call ip.events.unregister(\"post_run_cell\", post_counts) using the same function you registered."}
    checks={["Run one small cell.", "Check the row count appears.", "Unregister and run it again."]}
  />
);
