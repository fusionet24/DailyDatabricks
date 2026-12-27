import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// site/tips/Unity Catalog/Transactions.qmd
// https://docs.databricks.com/aws/en/transactions/transaction-modes
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="txn"
    eyebrow="Unity Catalog"
    title="Three writes."
    accent="One commit."
    description="Move money between two accounts and log the transfer. If any statement fails, roll back all three changes."
    layers={["Debit", "Credit", "Log"]}
  />
);
