import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <BrandLogo />
        <p>© لغتي | رحلة تعلم مليئة بالمرح</p>
        <div className="footer-links">
          <Link href="/login">تسجيل الدخول</Link>
          <Link href="/signup">إنشاء حساب</Link>
          <Link href="/contact">تواصل معنا</Link>
          <Link href="/#home" className="footer-top-link">
            العودة للأعلى
            <ArrowUp aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
