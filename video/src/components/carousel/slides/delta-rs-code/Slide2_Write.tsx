import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide2_Write: React.FC = () => (
  <CarouselLayout
    deck="patterns"
    page={2}
    eyebrow="Write"
    title="Start with two products."
    description="In a local Python environment with deltalake, pyarrow and pandas installed, choose an unused directory."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[5, 9]}
      code={`import pyarrow as pa
from deltalake import write_deltalake

path = "./bakery"
sales = pa.table({
    "product": ["Croissant", "Baguette"],
    "revenue": [360, 255]
})
write_deltalake(path, sales)`}
    />
  </CarouselLayout>
);
