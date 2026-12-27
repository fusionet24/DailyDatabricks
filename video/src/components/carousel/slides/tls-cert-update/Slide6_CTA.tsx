import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="tls"
    title="Repeat the check."
    action="Include your scheduled jobs in the next certificate review. Follow the current Databricks guidance for your endpoint."
    checks={["Review custom trust stores.", "Check certificate pins.", "Retest with the deployed client."]}
  />
);
