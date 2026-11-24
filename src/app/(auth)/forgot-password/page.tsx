import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthPageShell } from "@/components/auth-page-shell";
import { buttonPrimary } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "استعادة الحساب",
};

export default function ForgotPasswordPage() {
  return (
    <AuthPageShell
      title="استعد الوصول إلى حسابك"
      description="أدخل البريد الإلكتروني المرتبط بحساب ولي الأمر لبدء الاستعادة"
      eyebrow="استعادة الحساب"
    >
      <form className="grid gap-4">
        <label className="grid gap-2 text-[13px] font-extrabold text-palette-navy">
          <span>البريد الإلكتروني</span>
          <span className="relative flex items-center">
            <Mail className="pointer-events-none absolute right-[15px] text-text-soft" aria-hidden="true" size={18} />
            <input
              className="min-h-[52px] w-full rounded-[14px] border border-border-muted bg-surface-sky-soft py-0 pl-[15px] pr-[46px] font-[inherit] text-app-text outline-none transition-[border-color,box-shadow] duration-[160ms] ease-[ease] placeholder:text-text-faint focus:border-palette-teal focus:shadow-[0_0_0_3px_var(--surface-sky)]"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="name@example.com"
              dir="ltr"
              required
            />
          </span>
        </label>
        <button className={`${buttonPrimary} mt-[5px] min-h-[50px] w-full justify-center gap-[10px] disabled:cursor-not-allowed disabled:transform-none disabled:opacity-[0.58] disabled:shadow-none`} type="button" disabled>
          إرسال تعليمات الاستعادة
          <ArrowLeft aria-hidden="true" size={18} />
        </button>
      </form>
      <p className="mt-[15px] rounded-xl bg-surface-sky-soft px-[13px] py-[11px] text-[11px] leading-[1.8] text-text-soft">
        استعادة الحساب عبر البريد لن تعمل حتى تفعيل خدمة المصادقة
      </p>
      <p className="mb-0 mt-5 text-center text-[13px] text-text-muted">
        تذكرت كلمة المرور؟
        <Link className="font-black text-palette-teal" href="/login"> العودة لتسجيل الدخول</Link>
      </p>
    </AuthPageShell>
  );
}
