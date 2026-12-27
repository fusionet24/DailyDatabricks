import React from "react";
import { CarouselLayout } from "../CarouselLayout";
import { CarouselCodeBlock } from "../CarouselCodeBlock";

export const Slide2_Basics: React.FC = () => (
  <CarouselLayout
    deck="source"
    page={2}
    eyebrow="The reader"
    title="Start with two rows."
    description="A batch reader turns each input partition into rows. Use a tiny example first so you can check the result."
  >
    <CarouselCodeBlock
      language="PySpark"
      focus={[4, 5, 6]}
      code={`from pyspark.sql.datasource import (
    DataSource, DataSourceReader
)
class CityReader(DataSourceReader):
    def read(self, partition):
        yield ("Berlin", 18)
        yield ("London", 14)`}
    />
  </CarouselLayout>
);
