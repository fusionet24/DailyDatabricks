import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://docs.databricks.com/aws/en/compute/serverless/performance-modes
// https://docs.databricks.com/aws/en/security/network/serverless-network-security/network-policies
// https://docs.databricks.com/aws/en/compute/serverless/notebooks
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="serverless"
    eyebrow="Workload settings"
    title="Fine-tune"
    accent="serverless"
    description="Check how quickly a job must start, where it needs to connect and when a query should stop."
    layers={["Mode", "Network", "Timeout"]}
  />
);
