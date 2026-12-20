import { CompanyPage, companyMetadata } from "../company/view";

export const metadata = companyMetadata("societe-de-nettoyage-bouskoura");

export default function Page() {
  return <CompanyPage pageKey="societe-de-nettoyage-bouskoura" />;
}
