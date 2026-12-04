import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms of Use", description: "Terms governing the use of the Royal Med Global website and services.", path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" crumb="Terms">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>1. Our role</h2>
      <p>{site.name} is an independent education consultancy. We are not a university, do not award degrees, and do not guarantee admission, visas, scholarships, licensing-exam results or registration to practise. Final decisions rest with universities, embassies and regulators such as the National Medical Commission.</p>
      <h2>2. Information on this site</h2>
      <p>Fees, exchange rates, rules and other information are provided in good faith, are indicative, and may change without notice. Always confirm current details with us and the university before making payments.</p>
      <h2>3. Fees and payments</h2>
      <p>University tuition is paid directly to the university. Any service charges of {site.name} will be agreed with you in writing before you commit. Refunds, if any, follow the written agreement and the university&apos;s own refund policy.</p>
      <h2>4. Your responsibilities</h2>
      <ul>
        <li>Provide accurate and genuine information and documents.</li>
        <li>Check that your chosen programme meets the rules that apply to you.</li>
        <li>Do not misuse the website, submit spam, or attempt to disrupt it.</li>
      </ul>
      <h2>5. Intellectual property</h2>
      <p>Site content, logo and design belong to {site.name} or its licensors. Photos credited to third parties are used under their licences.</p>
      <h2>6. Liability</h2>
      <p>To the extent permitted by law, we are not liable for indirect losses or for decisions made by universities, governments or regulators.</p>
      <h2>7. Governing law</h2>
      <p>These terms are governed by the laws of India, and courts at Indore, Madhya Pradesh have jurisdiction.</p>
    </LegalPage>
  );
}
