import { createSectorPage } from "@/lib/sectorPage";
import { publiciteEnHebreuContent } from "@/lib/content/publiciteEnHebreu";

const page = createSectorPage({
  path: "publicite-en-hebreu",
  content: publiciteEnHebreuContent,
  area: "Israël",
  serviceType: "Hebrew-language Advertising",
  parent: null,
});

export const generateMetadata = page.generateMetadata;
export default page.Page;
