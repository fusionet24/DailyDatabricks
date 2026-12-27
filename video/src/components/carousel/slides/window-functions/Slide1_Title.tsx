import React from "react";
import { Cover } from "../../CarouselLayout";

// References for this series
// https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-named-window
// https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.Window.html
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="windows"
    eyebrow="SQL + PySpark"
    title="One window,"
    accent="two calculations."
    description="Calculate a total and an average per product without repeating the partition definition."
    layers={["Sales", "Window", "Metrics"]}
  />
);
