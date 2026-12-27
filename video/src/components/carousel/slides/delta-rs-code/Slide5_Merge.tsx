import React from "react";
import { CarouselLayout } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide5_Merge: React.FC = () => (
  <CarouselLayout
    deck="patterns"
    page={5}
    eyebrow="Merge"
    title="Update one row. Add another."
    description="Match products by name. Croissant gets a new value, Ciabatta joins the table and Baguette stays at 255."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[6, 8, 9]}
      code={`batch = pa.table({
    "product": ["Croissant", "Ciabatta"],
    "revenue": [450, 165]
})
(dt.merge(batch,
          "t.product = s.product",
          source_alias="s", target_alias="t")
   .when_matched_update_all()
   .when_not_matched_insert_all()
   .execute())`}
    />
  </CarouselLayout>
);
