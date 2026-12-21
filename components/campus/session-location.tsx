import { ChevronRight, MapPin, MapPinOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { isPhysical } from "@/lib/campus/locate";
import { usePlaceLabels } from "@/lib/hooks/use-place-labels";
import { PlaceText } from "./place-text";

type SessionLocationProps = {
  room: string;
  onOpen: (rooms: string[]) => void;
};

export function SessionLocation({ room, onOpen }: SessionLocationProps) {
  const t = useTranslations("Campus");
  const { summarize } = usePlaceLabels();
  const parts = summarize([room]);

  if (!isPhysical(room)) return null;

  if (parts.length === 0) {
    return (
      <p className="flex items-center gap-2.5 px-1 text-note text-foreground-muted">
        <MapPinOff
          size={16}
          strokeWidth={1.6}
          aria-hidden="true"
          className="shrink-0"
        />
        {t("unknown")}
      </p>
    );
  }

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => onOpen([room])}
      className="flex min-h-14 items-center gap-3 rounded-session bg-glass px-4.5 py-2.5 text-left ring-1 ring-hairline ring-inset transition-colors duration-120 ease-out hover:bg-muted active:bg-muted-hover motion-reduce:transition-none"
    >
      <MapPin
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0 text-link"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-px">
        <span className="text-label font-medium">{t("where")}</span>
        <span className="text-note text-foreground-secondary">
          <PlaceText parts={parts} />
        </span>
      </span>
      <ChevronRight
        size={16}
        strokeWidth={1.6}
        aria-hidden="true"
        className="shrink-0 text-foreground-muted"
      />
    </button>
  );
}
