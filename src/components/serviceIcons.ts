import { FileCheck, ListChecks, Luggage, MapPin, MessagesSquare, Plane } from "lucide-react";
import type { ServiceIcon } from "@/data/services";

export const serviceIcons: Record<ServiceIcon, typeof Plane> = {
  messages: MessagesSquare,
  "list-checks": ListChecks,
  "file-check": FileCheck,
  plane: Plane,
  luggage: Luggage,
  "map-pin": MapPin,
};
