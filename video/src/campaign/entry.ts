import { registerRoot } from "remotion";
import { CampaignCompositions } from "./compositions";

// Bundles only the campaign compositions. They are also registered in ../Root.tsx.
registerRoot(CampaignCompositions);
