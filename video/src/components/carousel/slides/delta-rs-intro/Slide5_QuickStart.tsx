import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide5_QuickStart: React.FC = () => (
  <CarouselLayout
    deck="delta"
    page={5}
    eyebrow="First read"
    title="Open a snapshot."
    description="Install deltalake, pyarrow and pandas. Change the path to an accessible Delta table with a product column."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[3, 6]}
      code={`from deltalake import DeltaTable

dt = DeltaTable("./bakery")
print(dt.version())

products = dt.to_pandas(
    columns=["product"]
)
print(products.head())`}
    />
    <Note>The read loads the selected column before head() displays five rows.</Note>
  </CarouselLayout>
);
