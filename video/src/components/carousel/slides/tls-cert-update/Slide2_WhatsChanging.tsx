import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide2_WhatsChanging: React.FC = () => (
  <CarouselLayout
    deck="tls"
    page={2}
    eyebrow="Certificate changes"
    title="What changed?"
    description="Databricks updated public TLS certificates in December 2026. Older clients and custom trust stores deserve a closer look."
  >
    <Steps
      items={[
        ["7 December", "Let’s Encrypt and Google Trust Services certificates moved to P-384 keys."],
        ["9 December", "DigiCert workspace certificates moved to stronger keys and a new G5 chain."],
        ["Separate change", "The wider migration across certificate authorities has its own rollout schedule."],
      ]}
    />
  </CarouselLayout>
);
