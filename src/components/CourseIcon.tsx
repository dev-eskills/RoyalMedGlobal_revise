import { Baby, Brain, HeartPulse, Pill, Stethoscope } from "lucide-react";
import ToothIcon from "./ToothIcon";
import type { CourseIcon as Name } from "@/data/courses";

const map = { stethoscope: Stethoscope, tooth: ToothIcon, pill: Pill, "heart-pulse": HeartPulse, baby: Baby, brain: Brain };

export default function CourseIcon({ name, className }: { name: Name; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden />;
}
