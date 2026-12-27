import React from "react";
import { CarouselLayout, Result } from "../../CarouselLayout";

export const Slide3_NewCAs: React.FC = () => (
  <CarouselLayout
    deck="tls"
    page={3}
    eyebrow="Trust chain"
    title="Where does the client look?"
    description="A client validates the server’s certificate chain against its trusted roots. Different tools may use different trust stores."
  >
    <Result
      columns={["Client", "Check"]}
      rows={[
        ["Browser", "System or browser roots"],
        ["Java job", "JVM trust store"],
        ["Container", "Bundled CA certificates"],
      ]}
      highlight={1}
      note="For the new DigiCert chain, Databricks also serves a cross-signature from the existing G2 root."
    />
  </CarouselLayout>
);
