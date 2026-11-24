import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthPageShell } from "@/components/auth-page-shell";
import { buttonPrimary } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "التحقق من البريد الإلكتروني",
};

export default function VerifyEmailPage() {
  return (
    <AuthPageShell
      title="تحقق من بريدك الإلكتروني"
      description="أدخل رمز التحقق المرسل إلى بريدك الإلكتروني لإكمال إنشاء الحساب"
      eyebrow="خطوة أخيرة"
    >
      <form className="grid gap-4">
        <label className="grid gap-2 text-[13px] font-extrabold text-palette-navy">
          <span>رمز التحقق</span>
          <input
            className="min-h-[52px] w-full rounded-[14px] border border-border-muted bg-surface-sky-soft px-4 text-center font-[inherit] tracking-[0.3em] text-app-text outline-none transition-[border-color,box-shadow] duration-[160ms] ease-[ease] placeholder:text-text-faint focus:border-palette-teal focus:shadow-[0_0_0_3px_var(--surface-sky)]"
            type="text"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="٠ ٠ ٠ ٠ ٠ ٠"
            dir="ltr"
            required
          />
        </label>
        <button className={`${buttonPrimary} mt-[5px] min-h-[50px] w-full justify-center gap-[10px] disabled:cursor-not-allowed disabled:transform-none disabled:opacity-[0.58] disabled:shadow-none`} type="button" disabled>
          تحقق من الرمز
          <ArrowLeft aria-hidden="true" size={18} />
        </button>
      </form>
      <p className="mt-[15px] rounded-xl bg-surface-sky-soft px-[13px] py-[11px] text-[11px] leading-[1.8] text-text-soft">
        إرسال رمز التحقق ومطابقته سيتاحان بعد ربط خدمة المصادقة
      </p>
      <p className="mb-0 mt-5 text-center text-[13px] text-text-muted">
        هل أدخلت بريدا غير صحيح؟
        <Link className="font-black text-palette-teal" href="/signup"> العودة لإنشاء الحساب</Link>
      </p>
    </AuthPageShell>
  );
}
