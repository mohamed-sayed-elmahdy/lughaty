import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthPageShell } from "@/components/auth-page-shell";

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
      <form className="auth-form">
        <label className="auth-field">
          <span>البريد الإلكتروني</span>
          <span className="auth-input-wrap">
            <Mail aria-hidden="true" size={18} />
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="name@example.com"
              dir="ltr"
              required
            />
          </span>
        </label>
        <p className="auth-inline-note">
          سنستخدم بريدك لإنشاء الحساب والتحقق من ملكيته
        </p>
        <button className="button button--primary auth-submit" type="button" disabled>
          إنشاء الحساب
          <ArrowLeft aria-hidden="true" size={18} />
        </button>
      </form>
      <p className="auth-form-note">
        إنشاء الحساب والتحقق من البريد غير مفعلين حتى ربط خدمة المصادقة
      </p>
      <p className="auth-switch">
        لديك حساب بالفعل؟
        <Link href="/login"> سجل الدخول</Link>
      </p>
    </AuthPageShell>
  );
}
