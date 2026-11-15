import { createSectorPage } from "@/lib/sectorPage";
import { marketingDigitalExpertsComptablesContent } from "@/lib/content/marketingDigitalExpertsComptables";

const page = createSectorPage({
  path: "marketing-digital-experts-comptables",
  content: marketingDigitalExpertsComptablesContent,
  area: "Israël",
  serviceType: "Digital Marketing for Accounting Firms",
});

export const generateMetadata = page.generateMetadata;
export default page.Page;
