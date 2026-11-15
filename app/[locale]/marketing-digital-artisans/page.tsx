import { createSectorPage } from "@/lib/sectorPage";
import { marketingDigitalArtisansContent } from "@/lib/content/marketingDigitalArtisans";

const page = createSectorPage({
  path: "marketing-digital-artisans",
  content: marketingDigitalArtisansContent,
  area: "Israël",
  serviceType: "Digital Marketing for Tradespeople and Local Services",
});

export const generateMetadata = page.generateMetadata;
export default page.Page;
