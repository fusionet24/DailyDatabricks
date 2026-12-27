import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide4_UseCases: React.FC = () => (
  <CarouselLayout
    deck="hashing"
    page={4}
    eyebrow="Compare rows"
    title="Check the values."
    description="Rows A and C have the same business key. Use the key columns to confirm the match before deciding which record to keep."
  >
    <Result
      columns={["Row", "customer_id", "order_id"]}
      rows={[
        ["A", "401", "72"],
        ["B", "401", "73"],
        ["C", "401", "72"],
      ]}
      highlight={2}
      note="A matching fingerprint alone cannot establish that the rows are equal."
    />
  </CarouselLayout>
);
