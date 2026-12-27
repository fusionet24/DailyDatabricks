import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide5_ActionRequired: React.FC = () => (
  <CarouselLayout
    deck="tls"
    page={5}
    eyebrow="If validation fails"
    title="Keep verification on."
    description="Capture the error and compare the client’s configuration with the latest Databricks certificate notice."
  >
    <Steps
      items={[
        ["Identify", "Record the endpoint, library version and validation error."],
        ["Update", "Apply the approved trust-store or client update for your environment."],
        ["Retest", "Recheck the same workload and endpoint in a test environment."],
      ]}
    />
  </CarouselLayout>
);
