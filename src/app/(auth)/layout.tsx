import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import type { RouteGroupLayoutProps } from "@/types/app";
import { buttonHeader, pageContainer } from "@/styles/tailwind";

export default function AuthLayout({ children }: RouteGroupLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_88%_18%,var(--surface-yellow)_0,transparent_22%),var(--app-surface)]">
      <header className="border-b border-border-soft bg-surface-card">
        <div className={`${pageContainer} flex min-h-[78px] items-center justify-between gap-5 max-[280px]:gap-1`}>
          <BrandLogo />
          <nav className="flex items-center gap-[18px] max-[280px]:shrink-0 max-[280px]:gap-1" aria-label="حساب ولي الأمر">
            <Link className="text-[13px] font-extrabold text-palette-navy max-[280px]:whitespace-nowrap max-[280px]:text-[10px]" href="/login">تسجيل الدخول</Link>
            <Link className={buttonHeader} href="/signup">إنشاء حساب</Link>
          </nav>
        </div>
      </header>
      {children}
      <footer className="mt-auto flex min-h-16 items-center justify-center gap-[18px] p-5 text-xs text-text-soft">
        <p className="m-0">© لغتي | رحلة تعلم مليئة بالمرح</p>
        <Link className="font-extrabold text-palette-teal" href="/">العودة إلى لغتي</Link>
      </footer>
    </div>
  );
}
