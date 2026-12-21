"use client";

import { useTranslations } from "next-intl";
import { ExternalLink } from "@/components/shared/external-link";
import { Sheet } from "@/components/ui/sheet";
import { BLOCKS_PLAN_PDF, CAMPUS_PLAN_PDF } from "@/lib/campus/links";
import { CampusFinder } from "./campus-finder";

type MapSheetProps = {
  rooms: string[] | null;
  onClose: () => void;
};

export function MapSheet({ rooms, onClose }: MapSheetProps) {
  const t = useTranslations("Campus");
  const session = useTranslations("Session");

  return (
    <Sheet
      open={rooms !== null}
      onClose={onClose}
      label={t("title")}
      closeLabel={session("close")}
      heading={<h2 className="text-heading">{t("title")}</h2>}
    >
      {rooms && <CampusFinder rooms={rooms} />}

      <div className="flex flex-col border-t border-divider pt-3">
        <p className="text-meta text-foreground-muted">{t("notToScale")}</p>
        <div className="flex flex-wrap gap-x-5">
          <ExternalLink href={CAMPUS_PLAN_PDF}>
            {t("officialCampus")}
          </ExternalLink>
          <ExternalLink href={BLOCKS_PLAN_PDF}>
            {t("officialBlocks")}
          </ExternalLink>
        </div>
      </div>
    </Sheet>
  );
}
