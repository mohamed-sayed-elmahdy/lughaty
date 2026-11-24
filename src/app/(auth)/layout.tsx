import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import type { RouteGroupLayoutProps } from "@/types/app";

export default function AuthLayout({ children }: RouteGroupLayoutProps) {
  return (
    <div className="auth-layout">
      <header className="auth-layout-header">
        <div className="page-container auth-layout-header-inner">
          <BrandLogo />
          <nav className="auth-layout-nav" aria-label="حساب ولي الأمر">
            <Link href="/login">تسجيل الدخول</Link>
            <Link className="button button--header" href="/signup">إنشاء حساب</Link>
          </nav>
        </div>
      </header>
      {children}
      <footer className="auth-layout-footer">
        <p>© لغتي | رحلة تعلم مليئة بالمرح</p>
        <Link href="/">العودة إلى لغتي</Link>
      </footer>
    </div>
  );
}
