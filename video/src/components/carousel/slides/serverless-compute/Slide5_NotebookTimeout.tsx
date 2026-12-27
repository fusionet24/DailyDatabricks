import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide5_NotebookTimeout: React.FC = () => (
  <CarouselLayout
    deck="serverless"
    page={5}
    eyebrow="Notebook settings"
    title="Put a limit on queries."
    description="A serverless notebook normally starts with a 9,000-second timeout. Workspace admins can change that default."
  >
    <CarouselCodeBlock
      language="Python"
      focus={[1, 2, 3, 4]}
      code={`spark.conf.set(
    "spark.databricks.execution.timeout",
    "3600"
)`}
    />
    <Note>This notebook now has a one-hour Spark query timeout. The value is in seconds.</Note>
  </CarouselLayout>
);
