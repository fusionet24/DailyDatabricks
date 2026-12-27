import React from "react";
import { CarouselLayout, Note } from "../CarouselLayout";
import { CarouselCodeBlock } from "../CarouselCodeBlock";

export const Slide4_Implementation: React.FC = () => (
  <CarouselLayout
    deck="source"
    page={4}
    eyebrow="Registration"
    title="Read it like a file."
    description="Register the class in your Spark session, then load the format by name. The schema supplies the column names."
  >
    <CarouselCodeBlock
      language="PySpark"
      focus={[1, 4]}
      code={`spark.dataSource.register(Weather)

df = (spark.read
      .format("weather")
      .load())

df.orderBy("city").show()`}
    />
    <Note>Expected rows in city order · Berlin 18 and London 14.</Note>
  </CarouselLayout>
);
