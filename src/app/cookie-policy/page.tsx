import LegalPage from "@/components/LegalPage";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Cookie Policy", description: "How Royal Med Global uses cookies and how to change your choices.", path: "/cookie-policy" });

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" crumb="Cookie Policy">
      <p>Cookies are small files stored on your device. We use them only as described below, and non-essential cookies are set only after you give consent.</p>
      <h2>Categories</h2>
      <ul>
        <li><strong>Necessary</strong> (always on): remember your cookie choice (<code>rmg_consent</code>, 6 months) and keep the site working. Your saved universities (wishlist) are stored in your browser&apos;s local storage and never leave your device.</li>
        <li><strong>Analytics</strong> (optional): Google Analytics 4 helps us understand which pages are useful. Loaded only if you accept analytics.</li>
        <li><strong>Marketing</strong> (optional): Meta Pixel measures the effectiveness of our ads. Loaded only if you accept marketing.</li>
      </ul>
      <p>We use Google Consent Mode v2 with all storage set to &quot;denied&quot; by default.</p>
      <h2>Embedded content</h2>
      <p>Our contact page embeds Google Maps, and WhatsApp links open WhatsApp. These services may set their own cookies when you interact with them.</p>
      <h2>Change your choice</h2>
      <p>You can change or withdraw consent at any time: <CookieSettingsLink className="font-semibold text-accent underline" />.</p>
    </LegalPage>
  );
}
