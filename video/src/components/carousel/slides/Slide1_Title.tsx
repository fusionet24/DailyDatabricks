import React from "react";
import { Cover } from "../CarouselLayout";

// References for this series
// https://spark.apache.org/docs/latest/api/python/tutorial/sql/python_data_source.html
export const Slide1_Title: React.FC = () => (
  <Cover
    deck="source"
    eyebrow="Spark 4.0+"
    title="Build your own"
    accent="data source"
    description="Give a Python connector a name and a schema. Then read it with the same API you use for a file."
    layers={["Source", "Reader", "DataFrame"]}
  />
);
