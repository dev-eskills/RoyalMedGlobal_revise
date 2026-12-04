import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Disclaimer", description: "Important information about Royal Med Global's role, fees and regulatory information.", path: "/disclaimer" });

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" crumb="Disclaimer">
      <p>{site.disclaimer}</p>
      <h2>Regulatory information</h2>
      <p>Summaries of NMC, NEET, FMGE/NExT and visa rules are simplified for general guidance and may not reflect the latest changes. Always refer to official notifications from the National Medical Commission, National Board of Examinations and relevant embassies.</p>
      <h2>University listings</h2>
      <p>Listings marked &quot;placeholder&quot; or &quot;fees to be confirmed&quot; are not yet verified for the current intake. Names of universities are used for identification only and do not imply endorsement by those universities unless stated.</p>
      <h2>Testimonials</h2>
      <p>Testimonials marked as samples are illustrative and will be replaced with real, consented reviews.</p>
      <h2>Photos</h2>
      <p>Campus photos are of our partner university. Other photos are licensed stock or Wikimedia Commons images; city photos show the city, not a specific campus, and stock photos do not depict our students. See <Link href="/credits">photo credits</Link>.</p>
    </LegalPage>
  );
}
