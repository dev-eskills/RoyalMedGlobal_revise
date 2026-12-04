"use client";

import { useLeadModal } from "./LeadModal";

/** Royal Med Global's own mascot: a friendly young doctor. Opens the counselling popup. */
export default function Mascot() {
  const { open } = useLeadModal();
  return (
    <button
      type="button"
      onClick={() => open("Mascot")}
      aria-label="Hi, I'm Royal Med! Open free counselling"
      className="group fixed right-3 bottom-28 z-50 flex flex-col items-end md:right-6 md:bottom-6"
    >
      <span className="mr-2 mb-1 hidden rounded-2xl rounded-br-sm bg-primary px-3 py-1.5 sm:block text-[11px] font-semibold text-white shadow-lift transition group-hover:bg-accent">
        Hi, I&apos;m Royal Med!
      </span>
      <svg viewBox="0 0 120 130" className="size-12 animate-float drop-shadow-lg md:size-20" aria-hidden>
        {/* coat / shoulders */}
        <path d="M18 128c2-24 18-36 42-36s40 12 42 36z" fill="#fff" stroke="#0C1645" strokeWidth="3" />
        <path d="M60 92l-10 20 10 16 10-16z" fill="#001DA5" />
        {/* stethoscope */}
        <path d="M40 96c-4 14 2 22 10 22" fill="none" stroke="#0C1645" strokeWidth="3" strokeLinecap="round" />
        <circle cx="52" cy="118" r="4" fill="#F9BD24" stroke="#0C1645" strokeWidth="2" />
        {/* neck */}
        <rect x="52" y="78" width="16" height="16" rx="6" fill="#E9B48C" />
        {/* face */}
        <circle cx="60" cy="54" r="32" fill="#F4C9A3" stroke="#0C1645" strokeWidth="3" />
        {/* hair */}
        <path d="M29 50c0-20 14-32 31-32s31 12 31 30c-8-8-18-12-30-12-12 0-22 4-32 14z" fill="#2B1B12" />
        {/* head mirror */}
        <circle cx="60" cy="27" r="8" fill="#F9BD24" stroke="#0C1645" strokeWidth="2.5" />
        <circle cx="60" cy="27" r="3" fill="#fff" />
        {/* eyes */}
        <circle cx="48" cy="56" r="4" fill="#0C1645" />
        <circle cx="72" cy="56" r="4" fill="#0C1645" />
        <circle cx="49.5" cy="54.5" r="1.3" fill="#fff" />
        <circle cx="73.5" cy="54.5" r="1.3" fill="#fff" />
        {/* cheeks */}
        <circle cx="42" cy="66" r="4" fill="#F59E9E" opacity=".6" />
        <circle cx="78" cy="66" r="4" fill="#F59E9E" opacity=".6" />
        {/* smile */}
        <path d="M50 68c5 6 15 6 20 0" fill="none" stroke="#0C1645" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </button>
  );
}
