"use client";

import { type ReactNode, useEffect, useState } from "react";

import { usePathname } from "next/navigation";

import { useTranslation } from "react-i18next";

import { LanguageSwitcher } from "@/components/language-switcher";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useCurrentUser } from "@/hooks/use-current-user";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

import { EgressIpNavbar, EgressIpProvider } from "./egress-ip-banner";
import { LiveClock } from "./live-clock";
import { PageBreadcrumb } from "./page-breadcrumb";
import { AccountSwitcher } from "./sidebar/account-switcher";
import { LayoutControls } from "./sidebar/layout-controls";
import { SearchDialog } from "./sidebar/search-dialog";
import { ThemeSwitcher } from "./sidebar/theme-switcher";
import { UpdateBadge } from "./update-badge";

// 任务详情页保持原样：它自带头部/Tabs 与内边距，这里不再叠加全局头部和 padding。
function isFullBleed(pathname: string) {
  const p = (() => {
    try {
      return decodeURIComponent(pathname);
    } catch {
      return pathname;
    }
  })();
  // 静态导出开了 trailingSlash，列表页自身的 pathname 是 "/function/tasks/"，
  // 先去掉尾斜杠再判前缀，否则列表页会被误判成详情页而丢掉全局头部。
  const normalized = p.replace(/\/+$/, "");
  return normalized.startsWith("/function/tasks/");
}

export function MainContent({ children }: { children: ReactNode }) {
  return (
    <EgressIpProvider>
      <MainContentInner>{children}</MainContentInner>
    </EgressIpProvider>
  );
}

function MainContentInner({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const currentUser = useCurrentUser();
  const pathname = usePathname();
  const [version, setVersion] = useState("");

  useEffect(() => {
    api
      .version()
      .then((h) => setVersion((h.version ?? "").replace(/^v(?=\d)/, "")))
      .catch(() => setVersion(""));
  }, []);

  if (isFullBleed(pathname)) {
    return <>{children}</>;
  }

  const normalizedPath = (() => {
    try {
      return decodeURIComponent(pathname).replace(/\/+$/, "");
    } catch {
      return pathname.replace(/\/+$/, "");
    }
  })();
  const hideFooter = normalizedPath === "/chat" || normalizedPath === "/function/repeater";

  return (
    <>
      <header
        className={cn(
          "flex h-14 shrink-0 items-center gap-2 border-border/80 border-b bg-card/85 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-14",
          "[html[data-navbar-style=sticky]_&]:sticky [html[data-navbar-style=sticky]_&]:top-0 [html[data-navbar-style=sticky]_&]:z-50 [html[data-navbar-style=sticky]_&]:overflow-hidden [html[data-navbar-style=sticky]_&]:rounded-t-[inherit] [html[data-navbar-style=sticky]_&]:bg-card/80 [html[data-navbar-style=sticky]_&]:backdrop-blur-md",
        )}
      >
        <div className="flex w-full min-w-0 items-center gap-2.5 px-4 lg:gap-3 lg:px-6">
          <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
            <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
            <Separator
              orientation="vertical"
              className="mx-1 data-[orientation=vertical]:h-4 data-[orientation=vertical]:self-center"
            />
            <PageBreadcrumb />
          </div>
          <div className="min-w-0 flex-1">
            <EgressIpNavbar />
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <SearchDialog />
            <LiveClock />
            {version && (
              <span className="hidden rounded-full border border-border/80 bg-muted/50 px-2 py-0.5 font-medium font-mono text-[10px] text-muted-foreground tabular-nums xl:inline-flex">
                v{version}
              </span>
            )}
            <UpdateBadge />
            <Separator
              orientation="vertical"
              className="mx-0.5 hidden data-[orientation=vertical]:h-4 data-[orientation=vertical]:self-center sm:block"
            />
            <LanguageSwitcher />
            <LayoutControls />
            <ThemeSwitcher />
            <AccountSwitcher users={[currentUser]} />
          </div>
        </div>
      </header>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden p-4 has-data-[content-padding=false]:p-0 md:p-6 md:has-data-[content-padding=false]:p-0">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
        {!hideFooter && (
          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-border/70 border-t pt-4 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="inline-block size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="font-medium text-foreground/80">{t("footer.projectTitle")}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{t("footer.defenseTag")}</span>
              {version && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {t("common.version")} {version}
                  </span>
                </>
              )}
            </div>
          </footer>
        )}
      </div>
    </>
  );
}
