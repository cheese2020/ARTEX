import type { ReactNode } from "react";

import { ThemeSwitcher } from "@/app/(main)/_components/sidebar/theme-switcher";
import { LanguageSwitcher } from "@/components/language-switcher";

export default function AuthLayout({ children }: { readonly children: ReactNode }) {
  return (
    <>
      <div className="fixed top-4 right-4 z-50 flex items-center gap-1.5 sm:top-6 sm:right-6">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
      {children}
    </>
  );
}
