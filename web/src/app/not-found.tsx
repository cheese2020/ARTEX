"use client";

import Link from "next/link";

import { ArrowLeft, Compass, LayoutDashboard } from "lucide-react";
import { useTranslation } from "react-i18next";

import { BrandMark } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-6 py-16 text-center">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,oklch(0.52_0.19_258_/_12%),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative flex max-w-md flex-col items-center rounded-2xl border border-border/80 bg-card p-8 shadow-lg">
        <BrandMark size={44} className="mb-4 shadow-md" />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 font-medium font-mono text-primary text-xs">
          <Compass className="size-3.5" aria-hidden="true" />
          {t("notFound.badge")}
        </span>
        <h1 className="mt-4 font-semibold text-foreground text-xl tracking-tight">{t("notFound.title")}</h1>
        <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{t("notFound.description")}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Button asChild>
            <Link prefetch={false} replace href="/dashboard">
              <LayoutDashboard className="size-4" />
              {t("notFound.backDashboard")}
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link prefetch={false} replace href="/function/tasks">
              <ArrowLeft className="size-4" />
              {t("notFound.backHome")}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
