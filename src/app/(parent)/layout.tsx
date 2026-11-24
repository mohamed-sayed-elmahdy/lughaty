import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import type { RouteGroupLayoutProps } from "@/types/app";
import { pageContainer } from "@/styles/tailwind";

export default function ParentLayout({ children }: RouteGroupLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_8%_12%,var(--surface-sky)_0,transparent_26%),var(--app-surface)]">
      <header className="border-b border-border-soft bg-surface-card">
        <div className={`${pageContainer} flex min-h-[78px] items-center justify-between gap-5`}>
          <BrandLogo />
          <Link className="text-[13px] font-extrabold text-palette-navy" href="/">العودة إلى لغتي</Link>
        </div>
      </header>
      {children}
      <footer className="mt-auto flex items-center justify-center gap-[18px] p-5 text-xs text-text-soft">
        <p className="m-0">مساحة ولي الأمر</p>
        <Link className="font-extrabold text-palette-teal" href="/">العودة إلى لغتي</Link>
      </footer>
    </div>
  );
}
