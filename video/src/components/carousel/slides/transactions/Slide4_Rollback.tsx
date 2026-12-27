import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide4_Rollback: React.FC = () => (
  <CarouselLayout
    deck="txn"
    page={4}
    eyebrow="Rollback"
    title="Force a failure."
    description="In a second atomic block, log a transfer of 5,000 and credit Ada first. Debiting Grace last trips CHECK (balance &gt;= 0)."
  >
    <Result
      columns={["Measure", "Before", "After"]}
      rows={[
        ["Ada", "400", "400"],
        ["Grace", "225", "225"],
        ["Log rows", "1", "1"],
      ]}
      highlight={2}
      note="The failed debit rolls back the earlier credit and the new log row."
    />
  </CarouselLayout>
);
