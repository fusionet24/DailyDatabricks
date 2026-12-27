import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://community.databricks.com/t5/announcements/stronger-tls-certificates-protect-your-connections-to-databricks/td-p/179470
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="tls"
    eyebrow="Client compatibility"
    title="Check your"
    accent="TLS clients"
    description="A workspace can open in your browser while an older job still fails to connect. Check the client your job uses."
    layers={["Client", "Chain", "Trust"]}
  />
);
