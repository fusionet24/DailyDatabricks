import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide4_EgressControl: React.FC = () => (
  <CarouselLayout
    deck="serverless"
    page={4}
    eyebrow="Outbound access"
    title="Test the network policy."
    description="Dry-run mode lets you evaluate the effect of new egress rules before they block connections."
  >
    <Steps
      items={[
        ["Inventory", "List the destinations your workload needs."],
        ["Observe", "Test the policy in dry-run mode and review what it would deny."],
        ["Enforce", "Adjust the allowed destinations, then enforce and retest."],
      ]}
    />
  </CarouselLayout>
);
