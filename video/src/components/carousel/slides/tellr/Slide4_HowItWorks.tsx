import React from "react";
import { CarouselLayout, Steps } from "../../CarouselLayout";

export const Slide4_HowItWorks: React.FC = () => (
  <CarouselLayout
    deck="tellr"
    page={4}
    eyebrow="Setup"
    title="Build the first deck."
    description="The TellR tutorial at dailydatabricks.tips includes the installation notebook and walkthrough."
  >
    <Steps
      items={[
        ["Deploy the app", "Install databricks-tellr, configure the app and authorise access."],
        ["Prepare the data", "Create and test a Genie space on your chosen tables."],
        ["Save a profile", "Select the space, set the style and add the prompt."],
        ["Generate", "Ask the question and inspect the output."],
      ]}
    />
  </CarouselLayout>
);
