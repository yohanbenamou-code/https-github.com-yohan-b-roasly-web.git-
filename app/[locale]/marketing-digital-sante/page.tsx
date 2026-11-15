import { createSectorPage } from "@/lib/sectorPage";
import { marketingDigitalSanteContent } from "@/lib/content/marketingDigitalSante";

const page = createSectorPage({
  path: "marketing-digital-sante",
  content: marketingDigitalSanteContent,
  area: "Israël",
  serviceType: "Digital Marketing for Healthcare Practitioners",
});

export const generateMetadata = page.generateMetadata;
export default page.Page;
