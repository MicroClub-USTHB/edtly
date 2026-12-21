import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { PlaceText } from "@/components/campus/place-text";
import { usePlaceLabels } from "@/lib/hooks/use-place-labels";
import { cn } from "@/lib/utils";

type ExamLocationProps = {
  rooms: string[];
  quiet: boolean;
  onOpen: (rooms: string[]) => void;
};

export function ExamLocation({ rooms, quiet, onOpen }: ExamLocationProps) {
  const t = useTranslations("Campus");
  const { summarize } = usePlaceLabels();
  const parts = summarize(rooms).slice(0, 2);
  if (parts.length === 0) return null;

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => onOpen(rooms)}
      className={cn(
        "group -mt-2 -mb-3 ml-6.25 flex min-h-11 items-center self-start text-left text-note font-medium",
        !quiet && "text-link",
      )}
    >
      <span className="sr-only">{t("seeOnMap")}: </span>
      <span className="underline-offset-3 group-hover:underline group-focus-visible:underline group-active:underline">
        <PlaceText
          parts={parts}
          end={
            <ChevronRight
              size={14}
              strokeWidth={2}
              aria-hidden="true"
              className="ml-1 inline-block align-[-2px]"
            />
          }
        />
      </span>
    </button>
  );
}
