import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide2_WhatsChanging: React.FC = () => (
  <CarouselLayout
    deck="serverless"
    page={2}
    eyebrow="Workload review"
    title="Check the job first."
    description="Before moving a workload, write down the behaviour you need to preserve. Use that as your benchmark."
  >
    <Steps
      items={[
        ["Startup", "How long can the job wait before the first task runs?"],
        ["Dependencies", "Which storage locations and external services must it reach?"],
        ["Runtime", "When is a long query no longer useful?"],
      ]}
    />
  </CarouselLayout>
);
