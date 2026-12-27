import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="serverless"
    title="Rerun a familiar job."
    action="Keep the data and code constant. Change one setting at a time so you can explain the difference."
    checks={["Compare total duration and cost.", "Check outbound dependencies.", "Confirm the timeout suits the query."]}
  />
);
