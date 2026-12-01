import { Columns3, Rows3, Settings2 } from "lucide-react";
import type { View } from "@/lib/stores/view-store";

export const VIEW_TABS = [
  { view: "day", Icon: Rows3 },
  { view: "week", Icon: Columns3 },
  { view: "settings", Icon: Settings2 },
] as const satisfies readonly { view: View; Icon: typeof Rows3 }[];
