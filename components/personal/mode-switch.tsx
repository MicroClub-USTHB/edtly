"use client";

import { useTranslations } from "next-intl";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useMounted } from "@/lib/hooks/use-mounted";
import { setMode, useMode, type TimetableMode } from "@/lib/stores/mode-store";

type ModeSwitchProps = {
  id: string;
  size?: "md" | "compact";
  short?: boolean;
};

export function ModeSwitch({ id, size = "md", short = false }: ModeSwitchProps) {
  const t = useTranslations("Personal");
  const mode = useMode();
  const mounted = useMounted();

  return (
    <SegmentedControl<TimetableMode>
      id={id}
      label={t("view")}
      size={size}
      value={mounted ? mode : null}
      onChange={setMode}
      options={[
        {
          value: "mine",
          label: t(short ? "mineShort" : "mine"),
          ariaLabel: short ? t("mine") : undefined,
        },
        {
          value: "full",
          label: t(short ? "fullShort" : "full"),
          ariaLabel: short ? t("full") : undefined,
        },
      ]}
    />
  );
}
