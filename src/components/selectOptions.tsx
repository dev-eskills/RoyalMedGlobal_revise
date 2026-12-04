import { Globe2, LayoutGrid } from "lucide-react";
import { countries } from "@/data/countries";
import { courses } from "@/data/courses";
import { universitiesInCountry } from "@/data/universities";
import CourseIcon from "./CourseIcon";
import type { DropdownOption } from "./Dropdown";
import Flag from "./Flag";

const chip = "grid size-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-primary";

/** Country options with flag and university count. */
export function countryOptions({
  firstLabel = "All countries",
  firstHint,
  valueBy = "slug",
}: { firstLabel?: string; firstHint?: string; valueBy?: "slug" | "name" } = {}): DropdownOption[] {
  return [
    {
      value: "",
      label: firstLabel,
      hint: firstHint,
      icon: (
        <span className="grid h-4 w-6 shrink-0 place-items-center text-muted">
          <Globe2 className="size-4" aria-hidden />
        </span>
      ),
    },
    ...countries.map((c) => {
      const n = universitiesInCountry(c.slug).length;
      return {
        value: valueBy === "slug" ? c.slug : c.name,
        label: c.name,
        icon: <Flag slug={c.slug} />,
        meta: n ? `${n} ${n === 1 ? "university" : "universities"}` : undefined,
      };
    }),
  ];
}

/** Course / study level options with icon and a one-line hint. */
export function courseOptions({ firstLabel }: { firstLabel?: string | null } = {}): DropdownOption[] {
  const list: DropdownOption[] = courses.map((c) => ({
    value: c.slug,
    label: c.shortName,
    hint: `${c.duration.split(" (")[0]} · ${c.degree}`,
    keywords: c.name,
    icon: (
      <span className={chip}>
        <CourseIcon name={c.icon} className="size-4" />
      </span>
    ),
  }));
  if (firstLabel === null) return list;
  return [
    {
      value: "",
      label: firstLabel ?? "All levels",
      hint: "Every programme we offer",
      icon: (
        <span className={chip}>
          <LayoutGrid className="size-4" aria-hidden />
        </span>
      ),
    },
    ...list,
  ];
}
