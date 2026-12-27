import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide2_Problem: React.FC = () => (
  <CarouselLayout
    deck="txn"
    page={2}
    eyebrow="Separate statements"
    title="What if the credit fails?"
    description="Suppose the debit commits on its own. The credit fails and the job stops. The balances no longer add up."
  >
    <Result
      columns={["Step", "Change", "Status"]}
      rows={[
        ["1", "Debit 100", "Committed"],
        ["2", "Credit 100", "Failed"],
        ["3", "Log transfer", "Skipped"],
      ]}
      highlight={1}
      note="An independent commit on the first statement leaves a partial transfer."
    />
  </CarouselLayout>
);
