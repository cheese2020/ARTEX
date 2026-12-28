"use client";

import { ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

export function SidebarSupportCard() {
  const { t } = useTranslation();

  return (
    <div className="mx-1 mb-1.5 rounded-xl border border-sidebar-border bg-gradient-to-br from-indigo-500/15 via-sidebar-accent/70 to-cyan-500/10 p-3 text-sidebar-foreground group-data-[collapsible=icon]:hidden">
      <div className="flex items-center gap-1.5">
        <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/25">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
        </span>
        <span className="truncate font-semibold text-[11px] text-cyan-200 tracking-wide">
          {t("brand.editionBadge")}
        </span>
      </div>
      <div className="mt-1.5 font-medium text-sidebar-foreground text-xs">{t("brand.editionTitle")}</div>
      <p className="mt-0.5 text-[10px] text-sidebar-foreground/60 leading-relaxed">{t("brand.editionDesc")}</p>
    </div>
  );
}
