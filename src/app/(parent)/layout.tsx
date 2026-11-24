import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import type { RouteGroupLayoutProps } from "@/types/app";

export default function ParentLayout({ children }: RouteGroupLayoutProps) {
  return (
    <div className="parent-layout">
      <header className="parent-layout-header">
        <div className="page-container parent-layout-header-inner">
          <BrandLogo />
          <Link className="parent-layout-home-link" href="/">العودة إلى لغتي</Link>
        </div>
      </header>
      {children}
      <footer className="parent-layout-footer">
        <p>مساحة ولي الأمر</p>
        <Link href="/">العودة إلى لغتي</Link>
      </footer>
    </div>
  );
}
