"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Cpu, Lock, Radar, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { localizedError } from "@/i18n/errors";
import { api } from "@/lib/api";
import { auth } from "@/lib/auth";

export default function SetupPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<unknown>("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  // 查不到初始化状态时不能默认当成"未初始化"——那样会把初始化表单摆给一个
  // 其实已经设过密码的实例，用户照着填就会覆盖掉原密码。此时关闭入口。
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    api
      .authStatus()
      .then(({ initialized }) => {
        if (initialized) router.replace("/login");
      })
      .catch((err) => {
        setError(err);
        setUnavailable(true);
      })
      .finally(() => setChecking(false));
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("auth.passwordMismatch");
      return;
    }
    if (password.length < 8) {
      setError("auth.passwordMin");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { token } = await api.initPassword(password);
      auth.setToken(token);
      router.replace("/function/tasks");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  if (checking) return null;

  return (
    <div className="relative flex min-h-dvh flex-col bg-background lg:flex-row">
      {/* Left showcase panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#0c1324] p-12 text-white lg:flex lg:w-[46%] xl:w-[44%]">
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

      {/* Right setup form panel */}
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
              <h2 className="font-semibold text-2xl text-foreground tracking-tight">
                {unavailable ? t("auth.statusUnknown") : t("auth.initPassword")}
              </h2>
              <p className="text-muted-foreground text-sm">
                {unavailable ? t("auth.setupUnavailable") : t("auth.setupWelcome")}
              </p>
            </div>
            {unavailable ? (
              <div className="flex flex-col gap-4">
                {Boolean(error) && (
                  <p className="rounded-lg border border-destructive/25 bg-destructive/8 px-3 py-2 text-center font-medium text-destructive text-xs">
                    {localizedError(error, t)}
                  </p>
                )}
                <Button type="button" size="lg" className="w-full" onClick={() => window.location.reload()}>
                  {t("common.retry")}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="password">{t("account.newPassword")}</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("auth.minPlaceholder")}
                    autoFocus
                    autoComplete="new-password"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="confirm">{t("auth.confirmPassword")}</Label>
                  <Input
                    id="confirm"
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder={t("auth.reenterPassword")}
                    autoComplete="new-password"
                  />
                </div>
                {Boolean(error) && (
                  <p className="rounded-lg border border-destructive/25 bg-destructive/8 px-3 py-2 font-medium text-destructive text-xs">
                    {localizedError(error, t)}
                  </p>
                )}
                <Button type="submit" size="lg" className="mt-1 w-full" disabled={loading || !password || !confirm}>
                  {loading ? t("auth.saving") : t("auth.setupAndLogin")}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
