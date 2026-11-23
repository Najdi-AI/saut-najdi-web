import { metaFor, PageJsonLd } from "@/lib/pageFactory";
import { LegalPage } from "@/components/pages/LegalPage";
import { legal } from "@/content/legal";

export const metadata = metaFor("ar", "data-deletion");

export default function Page() {
  return (
    <>
      <PageJsonLd locale="ar" kind="data-deletion" />
      <LegalPage doc={legal.ar.dataDeletion} />
    </>
  );
}
