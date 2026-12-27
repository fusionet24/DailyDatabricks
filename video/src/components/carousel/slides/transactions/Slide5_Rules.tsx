import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide5_Rules: React.FC = () => (
  <CarouselLayout
    deck="txn"
    page={5}
    eyebrow="Prerequisites"
    title="Check both tables."
    description="This example uses Unity Catalog managed Delta tables and a non-interactive transaction."
  >
    <Steps
      items={[
        ["Enable catalog commits", "Check the catalogManaged feature on every write target."],
        ["Choose compute", "Use a SQL warehouse, serverless compute or Databricks Runtime 18.0 or later."],
        ["Prepare outside the block", "Create the tables and add the balance constraint before running the transfer."],
      ]}
    />
  </CarouselLayout>
);
