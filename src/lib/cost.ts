import type { University } from "@/data/universities";
import { mbbsCourse } from "@/data/universities";

export type CostInputs = {
  years: number;
  tuitionPerYear: number;
  hostelPerYear: number;
  messPerYear: number;
  visaInsurancePerYear: number;
  flightPerTrip: number;
  tripsPerYear: number;
};

export function defaultCostInputs(u: University): CostInputs {
  const c = mbbsCourse(u);
  return {
    years: c.durationYears,
    tuitionPerYear: c.tuitionPerYearUSD ?? 0,
    hostelPerYear: u.living.hostelPerYearUSD ?? 0,
    messPerYear: u.living.messPerYearUSD ?? 0,
    visaInsurancePerYear: u.living.visaInsurancePerYearUSD ?? 0,
    flightPerTrip: u.living.flightPerTripUSD ?? 0,
    tripsPerYear: 2,
  };
}

export function costBreakdown(i: CostInputs) {
  const rows = [
    { label: "Tuition", perYear: i.tuitionPerYear },
    { label: "Hostel", perYear: i.hostelPerYear },
    { label: "Mess / food", perYear: i.messPerYear },
    { label: "Visa, insurance & registration", perYear: i.visaInsurancePerYear },
    { label: "Flights", perYear: i.flightPerTrip * i.tripsPerYear },
  ].map((r) => ({ ...r, total: r.perYear * i.years }));
  const perYear = rows.reduce((s, r) => s + r.perYear, 0);
  return { rows, perYear, total: perYear * i.years };
}

/** Total tuition for the full course, always computed from the yearly fee. */
export function totalTuition(u: University) {
  const c = mbbsCourse(u);
  return c.tuitionPerYearUSD === null ? null : c.tuitionPerYearUSD * c.durationYears;
}
