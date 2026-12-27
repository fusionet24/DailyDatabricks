import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide2_SQL: React.FC = () => (
  <CarouselLayout
    deck="windows"
    page={2}
    eyebrow="Databricks SQL"
    title="Name the window."
    description="Define w once at the end of the query. Both functions use the same product partition, and each sale keeps its own row."
  >
    <CarouselCodeBlock
      language="SQL"
      focus={[2, 3, 5]}
      code={`SELECT product, amount,
       SUM(amount) OVER w AS total,
       AVG(amount) OVER w AS avg
FROM sales
WINDOW w AS (PARTITION BY product);`}
    />
    <Note>With no ordering or explicit frame here, both aggregates see the whole product partition.</Note>
  </CarouselLayout>
);
