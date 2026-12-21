import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type ExamRoomsProps = {
  rooms: string[];
  className?: string;
};

export function ExamRooms({ rooms, className }: ExamRoomsProps) {
  const t = useTranslations("Exams");

  return (
    <div className="flex items-start gap-2">
      <MapPin
        size={17}
        strokeWidth={1.75}
        aria-hidden="true"
        className="mt-1.25 shrink-0 opacity-75"
      />
      <ul aria-label={t("rooms")} className="flex flex-wrap gap-1.5">
        {rooms.map((room) => (
          <li
            key={room}
            className={cn(
              "rounded-lg px-2.5 py-0.5 text-label font-medium wrap-anywhere",
              className,
            )}
          >
            {room}
          </li>
        ))}
      </ul>
    </div>
  );
}
