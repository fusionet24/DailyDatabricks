import React from "react";
import { Recap } from "../../CarouselLayout";

export const Slide6_CTA: React.FC = () => (
  <Recap
    deck="txn"
    title="Prove the rollback."
    action="Use the setup and test data at dailydatabricks.tips/s/transactions."
    checks={["Run the successful transfer.", "Trip the balance constraint.", "Compare both balances and the log."]}
  />
);
