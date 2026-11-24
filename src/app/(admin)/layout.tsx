import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import type { RouteGroupLayoutProps } from "@/types/app";
import { pageContainer } from "@/styles/tailwind";

export default function AdminLayout({ children }: RouteGroupLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-app-surface">
      <header className="border-b border-palette-navy bg-palette-navy text-app-primary-text">
        <div className={`${pageContainer} flex min-h-[78px] items-center justify-between gap-5`}>
          <BrandLogo inverted />
          <Link className="text-[13px] font-extrabold text-app-primary-text" href="/">العودة إلى الموقع</Link>
        </div>
      </header>
      {children}
      <footer className="mt-auto flex items-center justify-center gap-[18px] bg-palette-navy p-5 text-xs text-app-primary-text">مساحة إدارة لغتي</footer>
    </div>
  );
}
