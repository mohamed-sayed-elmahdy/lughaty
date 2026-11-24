import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { buttonPrimary, sectionKicker, textLink } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "لا تملك صلاحية الوصول",
};

export default function AccessDeniedPage() {
  return (
    <main className="grid min-h-[65vh] place-items-center px-6 py-12">
      <section className="w-full max-w-[560px] rounded-[28px] border border-border-soft bg-surface-card p-[clamp(28px,5vw,48px)] text-center shadow-lughaty-card">
        <span className="mx-auto mb-5 grid h-[62px] w-[62px] place-items-center rounded-[20px] bg-surface-orange text-palette-orange-deep" aria-hidden="true">
          <ShieldAlert size={30} />
        </span>
        <span className={sectionKicker}>الوصول غير متاح</span>
        <h1 className="my-[10px] text-[clamp(25px,4vw,34px)] leading-[1.5] text-palette-navy">لا تملك صلاحية الوصول إلى هذا المحتوى</h1>
        <p className="mb-6 mt-0 text-text-muted">ارجع إلى الصفحات المتاحة أو تواصل معنا إذا كنت تعتقد أن هذا حدث بالخطأ</p>
        <div className="flex items-center justify-center gap-5">
          <Link className={buttonPrimary} href="/">
            العودة إلى الرئيسية
            <ArrowLeft aria-hidden="true" size={18} />
          </Link>
          <Link className={textLink} href="/contact">تواصل معنا</Link>
        </div>
      </section>
    </main>
  );
}
