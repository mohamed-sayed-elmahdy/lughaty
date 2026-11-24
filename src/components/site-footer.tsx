import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { pageContainer } from "@/styles/tailwind";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-soft bg-surface-card">
      <div className={`${pageContainer} flex min-h-[90px] items-center justify-between gap-5 max-[760px]:min-h-20 max-[760px]:flex-wrap max-[760px]:justify-between max-[760px]:py-[13px]`}>
        <BrandLogo compact />
        <p className="text-[11px] text-text-soft max-[760px]:order-1 max-[760px]:m-0 max-[760px]:w-full max-[760px]:text-center">© لغتي | رحلة تعلم مليئة بالمرح</p>
        <div className="flex items-center gap-5">
          <Link className="inline-flex items-center gap-[7px] text-[11px] font-bold text-text-muted hover:text-palette-teal" href="/login">تسجيل الدخول</Link>
          <Link className="inline-flex items-center gap-[7px] text-[11px] font-bold text-text-muted hover:text-palette-teal" href="/signup">إنشاء حساب</Link>
          <Link className="inline-flex items-center gap-[7px] text-[11px] font-bold text-text-muted hover:text-palette-teal" href="/contact">تواصل معنا</Link>
          <Link href="/#home" className="inline-flex items-center gap-[7px] text-[11px] font-extrabold text-palette-teal">
            العودة للأعلى
            <ArrowUp aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
