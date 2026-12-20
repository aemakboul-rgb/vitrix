import { CompanyPage, companyMetadata } from "../company/view";

export const metadata = companyMetadata("notre-entreprise");

export default function Page() {
  return <CompanyPage pageKey="notre-entreprise" />;
}
