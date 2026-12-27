import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide3_Examples: React.FC = () => (
  <CarouselLayout
    deck="hashing"
    page={3}
    eyebrow="PySpark"
    title="Add a fingerprint."
    description="Here a match means the same customer and order. We intentionally leave the ingestion timestamp out of the comparison."
  >
    <CarouselCodeBlock
      language="PySpark"
      focus={[6, 7]}
      code={`from pyspark.sql import functions as F

keys = ["customer_id", "order_id"]

tagged = df.withColumn(
    "row_hash",
    F.xxhash64(*keys)
)`}
    />
    <Note>Keep the original columns in tagged so you can check candidate matches.</Note>
  </CarouselLayout>
);
