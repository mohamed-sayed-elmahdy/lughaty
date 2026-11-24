import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthPageShell } from "@/components/auth-page-shell";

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
      <form className="auth-form">
        <label className="auth-field">
          <span>رمز التحقق</span>
          <input
            className="auth-code-input"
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
        <button className="button button--primary auth-submit" type="button" disabled>
          تحقق من الرمز
          <ArrowLeft aria-hidden="true" size={18} />
        </button>
      </form>
      <p className="auth-form-note">
        إرسال رمز التحقق ومطابقته سيتاحان بعد ربط خدمة المصادقة
      </p>
      <p className="auth-switch">
        هل أدخلت بريدا غير صحيح؟
        <Link href="/signup"> العودة لإنشاء الحساب</Link>
      </p>
    </AuthPageShell>
  );
}
