import { pages } from "../nettoyage-fin-de-chantier/content";
import { metadataFor, WorkPageView } from "../nettoyage-fin-de-chantier/view";

const page = pages.casablanca;
export const metadata = metadataFor(page);

export default function Page() {
  return <WorkPageView page={page} />;
}
