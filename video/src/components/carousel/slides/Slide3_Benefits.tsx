import React from "react";
import { CarouselLayout } from "../CarouselLayout";
import { CarouselCodeBlock } from "../CarouselCodeBlock";

export const Slide3_Benefits: React.FC = () => (
  <CarouselLayout
    deck="source"
    page={3}
    eyebrow="The contract"
    title="Name the format."
    description="Spark needs a name for format(), the columns you’ll return and a way to create the reader."
  >
    <CarouselCodeBlock
      language="PySpark"
      focus={[3, 6, 9]}
      code={`class Weather(DataSource):
    @classmethod
    def name(cls):
        return "weather"

    def schema(self):
        return "city STRING, temp_c INT"

    def reader(self, schema):
        return CityReader()`}
    />
  </CarouselLayout>
);
