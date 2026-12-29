"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useTranslation } from "react-i18next";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getSidebarItems } from "@/navigation/sidebar/sidebar-items";

export function PageBreadcrumb() {
  const { t } = useTranslation();
  const rawPath = usePathname();
  const normalized = (() => {
    try {
      return decodeURIComponent(rawPath).replace(/\/+$/, "") || "/dashboard";
    } catch {
      return rawPath.replace(/\/+$/, "") || "/dashboard";
    }
  })();

  const groups = getSidebarItems(t);
  let matchedGroup: string | undefined;
  let matchedTitle: string | undefined;

  for (const group of groups) {
    for (const item of group.items) {
      if ("url" in item && item.url) {
        const itemUrl = item.url.replace(/\/+$/, "");
        if (normalized === itemUrl || normalized.startsWith(`${itemUrl}/`)) {
          matchedGroup = group.label;
          matchedTitle = item.title;
          break;
        }
      }
    }
    if (matchedTitle) break;
  }

  return (
    <Breadcrumb className="hidden md:flex">
      <BreadcrumbList className="text-xs">
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link
              prefetch={false}
              href="/dashboard"
              className="font-semibold text-foreground/75 tracking-wide hover:text-primary"
            >
              ARTEX
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {matchedGroup && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <span className="text-muted-foreground">{matchedGroup}</span>
            </BreadcrumbItem>
          </>
        )}
        {matchedTitle && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="font-medium text-foreground">{matchedTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
