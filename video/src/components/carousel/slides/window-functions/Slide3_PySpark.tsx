import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide3_PySpark: React.FC = () => (
  <CarouselLayout
    deck="windows"
    page={3}
    eyebrow="PySpark"
    title="Reuse the object."
    description="Build a WindowSpec and pass it to both calls to over(). Change the partition in one place if the grouping changes."
  >
    <CarouselCodeBlock
      language="PySpark"
      focus={[4, 7, 8]}
      code={`from pyspark.sql import Window
from pyspark.sql import functions as F

w = Window.partitionBy("product")
df = sales.select(
    "product", "amount",
    F.sum("amount").over(w).alias("total"),
    F.avg("amount").over(w).alias("avg")
)`}
    />
  </CarouselLayout>
);
