import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthPageShell } from "@/components/auth-page-shell";
import { buttonPrimary } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "إنشاء حساب",
};

export default function SignupPage() {
  return (
    <AuthPageShell
      title="ابدأ رحلة تعلم جديدة"
      description="أنشئ حساب ولي الأمر للوصول إلى منتجات لغتي ومتابعة رحلة التعلم"
      eyebrow="حساب ولي الأمر"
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
        <p className="m-0 text-[11px] text-text-soft">
          سنستخدم بريدك لإنشاء الحساب والتحقق من ملكيته
        </p>
        <button className={`${buttonPrimary} mt-[5px] min-h-[50px] w-full justify-center gap-[10px] disabled:cursor-not-allowed disabled:transform-none disabled:opacity-[0.58] disabled:shadow-none`} type="button" disabled>
          إنشاء الحساب
          <ArrowLeft aria-hidden="true" size={18} />
        </button>
      </form>
      <p className="mt-[15px] rounded-xl bg-surface-sky-soft px-[13px] py-[11px] text-[11px] leading-[1.8] text-text-soft">
        إنشاء الحساب والتحقق من البريد غير مفعلين حتى ربط خدمة المصادقة
      </p>
      <p className="mb-0 mt-5 text-center text-[13px] text-text-muted">
        لديك حساب بالفعل؟
        <Link className="font-black text-palette-teal" href="/login"> سجل الدخول</Link>
      </p>
    </AuthPageShell>
  );
}
