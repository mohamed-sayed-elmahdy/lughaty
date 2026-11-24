import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import type { RouteGroupLayoutProps } from "@/types/app";

export default function AdminLayout({ children }: RouteGroupLayoutProps) {
  return (
    <div className="admin-layout">
      <header className="admin-layout-header">
        <div className="page-container admin-layout-header-inner">
          <BrandLogo />
          <Link href="/">العودة إلى الموقع</Link>
        </div>
      </header>
      {children}
      <footer className="admin-layout-footer">مساحة إدارة لغتي</footer>
    </div>
  );
}
