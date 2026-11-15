import { createSectorPage } from "@/lib/sectorPage";
import { marketingDigitalCoachsFormateursContent } from "@/lib/content/marketingDigitalCoachsFormateurs";

const page = createSectorPage({
  path: "marketing-digital-coachs-formateurs",
  content: marketingDigitalCoachsFormateursContent,
  area: "Israël",
  serviceType: "Digital Marketing for Coaches and Trainers",
});

export const generateMetadata = page.generateMetadata;
export default page.Page;
