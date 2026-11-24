import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthPageShell } from "@/components/auth-page-shell";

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
        <button className="button button--primary auth-submit" type="button" disabled>
          إرسال تعليمات الاستعادة
          <ArrowLeft aria-hidden="true" size={18} />
        </button>
      </form>
      <p className="auth-form-note">
        استعادة الحساب عبر البريد لن تعمل حتى تفعيل خدمة المصادقة
      </p>
      <p className="auth-switch">
        تذكرت كلمة المرور؟
        <Link href="/login"> العودة لتسجيل الدخول</Link>
      </p>
    </AuthPageShell>
  );
}
