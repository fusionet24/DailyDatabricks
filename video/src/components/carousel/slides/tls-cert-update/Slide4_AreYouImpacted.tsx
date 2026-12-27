import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide4_AreYouImpacted: React.FC = () => (
  <CarouselLayout
    deck="tls"
    page={4}
    eyebrow="Compatibility"
    title="Check the actual runtime."
    description="Use the same client version and network path as the job. A successful desktop test only tells you about that desktop."
  >
    <Steps
      items={[
        ["Trust store", "Find out whether the runtime uses a custom bundle."],
        ["Certificate pins", "Review pins tied to a specific leaf, key or intermediate."],
        ["TLS support", "Check that the runtime supports the certificate types your endpoint serves."],
      ]}
    />
  </CarouselLayout>
);
