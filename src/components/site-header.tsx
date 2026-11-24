import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { buttonHeader, pageContainer } from "@/styles/tailwind";

export function SiteHeader() {
  return (
    <header className="relative z-[5] border-b border-palette-sky/24 bg-[color-mix(in_srgb,var(--color-white)_94%,transparent)]">
      <div className={`${pageContainer} flex min-h-[84px] items-center justify-between gap-8 max-[760px]:min-h-[72px] max-[760px]:gap-3 max-[280px]:gap-1`}>
        <BrandLogo />
        <nav className="flex items-center gap-9 max-[760px]:hidden" aria-label="القائمة الرئيسية">
          <Link className="text-[14px] font-bold text-text-strong-muted transition-colors duration-[160ms] ease-[ease] hover:text-palette-teal" href="/#home">الرئيسية</Link>
          <Link className="text-[14px] font-bold text-text-strong-muted transition-colors duration-[160ms] ease-[ease] hover:text-palette-teal" href="/#products">المنتجات</Link>
          <Link className="text-[14px] font-bold text-text-strong-muted transition-colors duration-[160ms] ease-[ease] hover:text-palette-teal" href="/#about">عن لغتي</Link>
          <Link className="text-[14px] font-bold text-text-strong-muted transition-colors duration-[160ms] ease-[ease] hover:text-palette-teal" href="/contact">تواصل معنا</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-[10px] max-[280px]:gap-1">
          <Link className="inline-flex min-h-11 items-center justify-center whitespace-nowrap px-[10px] text-[12px] font-extrabold text-palette-navy hover:text-[13px] hover:text-palette-teal max-[280px]:min-h-9 max-[280px]:px-0 max-[280px]:text-[10px]" href="/login">
            تسجيل الدخول
          </Link>
          <Link className={buttonHeader} href="/signup">
            إنشاء حساب
          </Link>
        </div>
      </div>
    </header>
  );
}
