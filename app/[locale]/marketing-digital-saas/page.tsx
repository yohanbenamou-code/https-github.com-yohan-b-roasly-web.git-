import { createSectorPage } from "@/lib/sectorPage";
import { marketingDigitalSaasContent } from "@/lib/content/marketingDigitalSaas";

const page = createSectorPage({
  path: "marketing-digital-saas",
  content: marketingDigitalSaasContent,
  area: "Israël",
  serviceType: "Digital Marketing for SaaS and Startups",
});

export const generateMetadata = page.generateMetadata;
export default page.Page;
