import type { SVGProps } from "react";

/** Tooth outline in lucide's style (24px grid, round caps). lucide-react has no tooth icon. */
export default function ToothIcon({ strokeWidth = 2, ...props }: SVGProps<SVGSVGElement> & { strokeWidth?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7.2 3C4.9 3 3 4.9 3 7.4c0 2.3.9 3.6 1.4 5.4.5 1.9.6 4.2 1.1 6.1.4 1.5 1 2.1 1.8 2.1 1.1 0 1.4-1.2 1.7-2.6.3-1.5.6-3.4 3-3.4s2.7 1.9 3 3.4c.3 1.4.6 2.6 1.7 2.6.8 0 1.4-.6 1.8-2.1.5-1.9.6-4.2 1.1-6.1.5-1.8 1.4-3.1 1.4-5.4C21 4.9 19.1 3 16.8 3c-1.9 0-2.7 1-4.8 1S9.1 3 7.2 3Z" />
      <path d="M9 7.2c1 .5 2 .7 3 .7" />
    </svg>
  );
}
