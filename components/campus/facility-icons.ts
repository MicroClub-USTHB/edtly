import {
  Accessibility,
  ChevronsUp,
  DoorOpen,
  KeyRound,
  Toilet,
  type LucideIcon,
} from "lucide-react";
import type { Facility } from "@/lib/campus/floors";

export const FACILITY_ICONS: Record<
  Exclude<Facility, "reserved">,
  LucideIcon
> = {
  entrance: DoorOpen,
  stairs: ChevronsUp,
  ramp: Accessibility,
  wc: Toilet,
  office: KeyRound,
};
