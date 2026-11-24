import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <BrandLogo />
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          <Link className="nav-link" href="/#home">الرئيسية</Link>
          <Link className="nav-link" href="/#products">المنتجات</Link>
          <Link className="nav-link" href="/#about">عن لغتي</Link>
          <Link className="nav-link" href="/contact">تواصل معنا</Link>
        </nav>
        <div className="header-auth-actions">
          <Link className="header-login-link" href="/login">
            تسجيل الدخول
          </Link>
          <Link className="button button--header" href="/signup">
            إنشاء حساب
          </Link>
        </div>
      </div>
    </header>
  );
}
