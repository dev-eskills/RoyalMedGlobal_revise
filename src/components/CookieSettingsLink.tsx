"use client";

export function openCookieSettings() {
  window.dispatchEvent(new Event("rmg-open-cookie-settings"));
}

export default function CookieSettingsLink({ className, label = "Cookie settings" }: { className?: string; label?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {label}
    </button>
  );
}
