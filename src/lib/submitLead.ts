/**
 * Validates and rate-limits a lead or newsletter submission via `/api/lead`,
 * then forwards to Web3Forms from the browser when configured (Web3Forms'
 * Cloudflare protection blocks server-side Node.js `fetch` calls with 403).
 */
export async function submitLead(payload: Record<string, unknown>) {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
    web3forms?: Record<string, unknown>;
  };
  if (!res.ok || !json.ok) {
    throw new Error(json.error || "Something went wrong. Please try again.");
  }

  if (json.web3forms) {
    const wfRes = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(json.web3forms),
    });
    const wfJson = (await wfRes.json().catch(() => ({}))) as { success?: boolean; message?: string };
    if (!wfRes.ok || !wfJson.success) {
      throw new Error(wfJson.message || "We couldn't send your details. Please call or WhatsApp us.");
    }
  }
}
