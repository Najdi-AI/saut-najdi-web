import { metaFor, PageJsonLd } from "@/lib/pageFactory";
import { LegalPage } from "@/components/pages/LegalPage";
import { legal } from "@/content/legal";

export const metadata = metaFor("en", "data-deletion");

export default function Page() {
  return (
    <>
      <PageJsonLd locale="en" kind="data-deletion" />
      <LegalPage doc={legal.en.dataDeletion} />
    </>
  );
}
