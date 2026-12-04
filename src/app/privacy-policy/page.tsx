import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { fullAddress, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How Royal Med Global collects, uses and protects your personal data.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" crumb="Privacy Policy">
      <p>{site.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains how we process personal data when you use this website or our counselling services. We act as a Data Fiduciary under India&apos;s Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;), and we extend GDPR-style rights to visitors from other countries.</p>
      <h2>1. Who we are</h2>
      <p>{site.name}, {fullAddress}, India. Contact for privacy matters (Grievance Officer): <a href={`mailto:${site.email}`}>{site.email}</a>. {/* TODO(client): name a Grievance Officer. */}</p>
      <h2>2. Data we collect</h2>
      <ul>
        <li>Details you submit in forms: name, phone/WhatsApp number, email, city, NEET score, preferred country and course, and any message.</li>
        <li>Information shared during counselling and admission: academic records, passport and identity documents, as needed for university applications and visas.</li>
        <li>Technical data: device, browser and pages visited, and, only with your consent, analytics and marketing cookies (see our <Link href="/cookie-policy">Cookie Policy</Link>).</li>
      </ul>
      <h2>3. Why we use it (purpose and legal basis)</h2>
      <ul>
        <li>To respond to your enquiry and provide counselling (your consent).</li>
        <li>To process university applications, document legalisation and visas on your request (consent / performance of our service).</li>
        <li>To improve our website using analytics, only if you accept analytics cookies (consent).</li>
        <li>To meet legal obligations, such as record-keeping (legal obligation).</li>
      </ul>
      <h2>4. Sharing</h2>
      <p>We share data only as needed to deliver our services: with universities you apply to, translation/apostille agents, travel and visa partners, and service providers such as our form-handling (Web3Forms), hosting and, if consented, analytics (Google Analytics) and advertising (Meta) providers. We do not sell personal data.</p>
      <h2>5. International transfers</h2>
      <p>Applying abroad necessarily involves sending your documents to universities and authorities outside India. Where we transfer data, we do so only for the purpose you requested and in line with applicable law.</p>
      <h2>6. Retention</h2>
      <p>We keep enquiry data for up to 24 months after our last contact, and admission records for as long as required by law or by the university, after which we delete or anonymise them.</p>
      <h2>7. Your rights</h2>
      <p>Under the DPDP Act you may request access to a summary of your personal data, correction, completion or erasure, withdraw consent at any time, nominate another person to exercise your rights, and raise a grievance with us and then the Data Protection Board of India. Visitors from the EU/UK and elsewhere may also request data portability and object to or restrict processing. Email <a href={`mailto:${site.email}`}>{site.email}</a>; we respond within 30 days.</p>
      <h2>8. Children</h2>
      <p>Many of our applicants are under 18. Where a student is a minor, we seek verifiable consent from a parent or legal guardian, and we do not use children&apos;s data for tracking or targeted advertising.</p>
      <h2>9. Security</h2>
      <p>We use reasonable technical and organisational safeguards, including encrypted connections (HTTPS) and limited access to records.</p>
      <h2>10. Changes</h2>
      <p>We may update this policy and will change the &quot;Last updated&quot; date above.</p>
    </LegalPage>
  );
}
