"use client";

import { useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";

import { AlertTriangle, Cpu, Lock, Radar, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { auth } from "@/lib/auth";

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [readToEnd, setReadToEnd] = useState(false);
  const termsBodyRef = useRef<HTMLDivElement>(null);

  // 滚动到条款底部（含无需滚动即可完整展示的情况）方可点击「同意」。
  function handleTermsScroll() {
    const el = termsBodyRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 8) setReadToEnd(true);
  }

  useEffect(() => {
    if (!termsOpen) return;
    // 打开时重置，并处理内容本就不足一屏、无法触发滚动的场景。
    setReadToEnd(false);
    const el = termsBodyRef.current;
    if (el && el.scrollHeight <= el.clientHeight + 8) setReadToEnd(true);
  }, [termsOpen]);

  useEffect(() => {
    // 已登录直接进主界面（静态导出下无 middleware 代劳这层跳转）。
    const token = auth.getToken();
    if (token) {
      // localStorage 可能仍有凭据但 cookie 已丢失。先同步，再发起全新请求，
      // 避免服务端守卫或路由缓存把跳转送回仍处于 checking 状态的登录页。
      auth.setToken(token);
      window.location.replace("/function/tasks");
      return;
    }
    api
      .authStatus()
      .then(({ initialized }) => {
        if (!initialized) router.replace("/setup");
      })
      .catch(() => setError("auth.backendUnavailable"))
      .finally(() => setChecking(false));
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreed) {
      setError("auth.agreementRequired");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { token } = await api.login("ARTEX", password);
      auth.setToken(token);
      window.location.replace("/function/tasks");
    } catch {
      setError("auth.invalidCredentials");
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <div role="status" className="flex min-h-dvh items-center justify-center text-muted-foreground">
        {t("auth.checking")}
      </div>
    );
  }

  return (
    <div className="relative flex min-h-dvh flex-col bg-background lg:flex-row">
      {/* Left showcase panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#0c1324] p-12 text-white lg:flex lg:w-[46%] xl:w-[44%]">
        {/* Ambient cyber radial glows & subtle grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(79,70,229,0.34),transparent_48%),radial-gradient(circle_at_85%_82%,rgba(6,182,212,0.22),transparent_46%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:36px_36px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between">
          <BrandLogo subtitle={t("brand.subtitle")} inverted />
          <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-medium text-[11px] text-cyan-200">
            {t("brand.editionBadge")}
          </span>
        </div>

        <div className="relative z-10 my-auto space-y-8 py-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/15 px-3 py-1 font-medium text-indigo-200 text-xs">
              <span className="size-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              {t("auth.heroBadge")}
            </div>
            <h1 className="font-semibold text-2xl text-white leading-snug tracking-tight xl:text-[30px]">
              {t("auth.heroTitle")}
            </h1>
            <p className="max-w-lg text-slate-300/85 text-sm leading-relaxed">{t("auth.heroSubtitle")}</p>
          </div>

          <div className="grid gap-3">
            {[
              { icon: Cpu, title: t("auth.featurePlanningTitle"), desc: t("auth.featurePlanningDesc") },
              { icon: Radar, title: t("auth.featureVerifyTitle"), desc: t("auth.featureVerifyDesc") },
              { icon: Lock, title: t("auth.featureAuditTitle"), desc: t("auth.featureAuditDesc") },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-xs"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-cyan-300 ring-1 ring-indigo-400/30">
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-sm text-white">{title}</div>
                  <div className="mt-0.5 text-slate-300/75 text-xs">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-white/10 border-t pt-5 text-slate-400 text-xs">
          <span>{t("footer.projectTitle")}</span>
          <span className="font-mono text-slate-400/80">ARTEX</span>
        </div>
      </div>

      {/* Right auth form panel */}
      <div className="relative flex flex-1 flex-col items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-6 flex justify-center lg:hidden">
            <BrandLogo subtitle={t("brand.subtitle")} className="[&_span]:text-foreground" />
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-8 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
            <div className="mb-6 space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/8 px-2.5 py-0.5 font-medium text-[11px] text-primary">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                {t("auth.securePortal")}
              </div>
              <h2 className="font-semibold text-2xl text-foreground tracking-tight">{t("auth.login")}</h2>
              <p className="text-muted-foreground text-sm">{t("auth.welcome")}</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="username">{t("auth.username")}</Label>
                <Input id="username" value="ARTEX" readOnly className="bg-muted/70 font-mono text-muted-foreground" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">{t("auth.password")}</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("auth.enterPassword")}
                  autoFocus
                  autoComplete="current-password"
                />
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-muted/30 p-3">
                <Checkbox
                  id="agree-terms"
                  checked={agreed}
                  onCheckedChange={(v) => setAgreed(v === true)}
                  className="mt-0.5"
                />
                <Label htmlFor="agree-terms" className="font-normal text-muted-foreground text-xs leading-relaxed">
                  {t("auth.agreePrefix")}
                  <button
                    type="button"
                    onClick={() => setTermsOpen(true)}
                    className="mx-0.5 font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t("auth.termsLink")}
                  </button>
                </Label>
              </div>
              {error && (
                <p className="rounded-lg border border-destructive/25 bg-destructive/8 px-3 py-2 font-medium text-destructive text-xs">
                  {t(error, { defaultValue: error })}
                </p>
              )}
              <Button type="submit" size="lg" className="mt-1 w-full" disabled={loading || !password || !agreed}>
                {loading ? t("auth.signingIn") : t("auth.login")}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Dialog open={termsOpen} onOpenChange={setTermsOpen}>
        <DialogContent className="gap-0 p-0 sm:max-w-2xl">
          <DialogHeader className="flex-row items-center gap-3 border-b px-6 py-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShieldCheck className="size-5" />
            </div>
            <div className="space-y-0.5">
              <DialogTitle className="text-base">{t("terms.title")}</DialogTitle>
              <p className="text-muted-foreground text-xs">{t("terms.version")}</p>
            </div>
          </DialogHeader>

          <div
            ref={termsBodyRef}
            onScroll={handleTermsScroll}
            className="max-h-[60vh] space-y-5 overflow-y-auto px-6 py-5 text-muted-foreground text-sm leading-relaxed"
          >
            <p className="rounded-lg border bg-muted/40 p-3 text-foreground/80">
              {t("terms.introduction")}
              <span className="font-medium text-foreground"> {t("terms.acceptance")}</span>
            </p>

            <section className="space-y-1.5">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-md bg-muted font-semibold text-muted-foreground text-xs">
                  1
                </span>
                {t("terms.licenseTitle")}
              </h4>
              <p className="pl-7">{t("terms.license")}</p>
            </section>

            <section className="space-y-1.5">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-md bg-muted font-semibold text-muted-foreground text-xs">
                  2
                </span>
                {t("terms.scopeTitle")}
              </h4>
              <p className="pl-7">{t("terms.scope")}</p>
            </section>

            <section className="space-y-2">
              <h4 className="flex items-center gap-2 font-medium text-destructive">
                <span className="flex size-5 items-center justify-center rounded-md bg-destructive/10 font-semibold text-destructive text-xs">
                  3
                </span>
                <AlertTriangle className="size-4" />
                {t("terms.prohibitedTitle")}
              </h4>
              <ul className="ml-7 list-decimal space-y-1.5 rounded-lg border border-destructive/20 bg-destructive/5 p-3 pl-8 text-foreground/80 marker:text-destructive/70">
                <li>{t("terms.noNetworkAttacks")}</li>
                <li>{t("terms.noRealPentesting")}</li>
                <li>{t("terms.noCrime")}</li>
                <li>{t("terms.noTampering")}</li>
                <li>{t("terms.noIllegalUse")}</li>
              </ul>
            </section>

            <section className="space-y-1.5">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-md bg-muted font-semibold text-muted-foreground text-xs">
                  4
                </span>
                {t("terms.ipTitle")}
              </h4>
              <p className="pl-7">{t("terms.ip")}</p>
            </section>

            <section className="space-y-1.5">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-md bg-muted font-semibold text-muted-foreground text-xs">
                  5
                </span>
                {t("terms.privacyTitle")}
              </h4>
              <p className="pl-7">{t("terms.privacy")}</p>
            </section>

            <section className="space-y-1.5">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-md bg-muted font-semibold text-muted-foreground text-xs">
                  6
                </span>
                {t("terms.complianceTitle")}
              </h4>
              <p className="pl-7">
                {t("terms.compliance")}
                <span className="font-medium text-foreground"> {t("terms.responsibility")}</span>
              </p>
            </section>

            <section className="space-y-1.5">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-md bg-muted font-semibold text-muted-foreground text-xs">
                  7
                </span>
                {t("terms.disclaimerTitle")}
              </h4>
              <p className="pl-7">{t("terms.disclaimer")}</p>
            </section>

            <section className="space-y-1.5">
              <h4 className="flex items-center gap-2 font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-md bg-muted font-semibold text-muted-foreground text-xs">
                  8
                </span>
                {t("terms.changesTitle")}
              </h4>
              <p className="pl-7">{t("terms.changes")}</p>
            </section>
          </div>

          <DialogFooter className="mx-0 mb-0 flex-col items-stretch gap-2 rounded-b-xl px-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground text-xs">{readToEnd ? t("terms.readAll") : t("terms.scrollToEnd")}</p>
            <DialogClose asChild>
              <Button
                type="button"
                disabled={!readToEnd}
                onClick={() => {
                  setAgreed(true);
                  setError("");
                }}
              >
                {t("terms.agreeAll")}
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
