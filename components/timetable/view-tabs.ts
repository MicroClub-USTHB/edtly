import { Columns3, GraduationCap, Rows3, Settings2 } from "lucide-react";
import type { View } from "@/lib/views";

export const VIEW_TABS = [
  { view: "day", Icon: Rows3 },
  { view: "week", Icon: Columns3 },
  { view: "exams", Icon: GraduationCap },
  { view: "settings", Icon: Settings2 },
] as const satisfies readonly { view: View; Icon: typeof Rows3 }[];
