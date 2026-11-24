import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthPageShell } from "@/components/auth-page-shell";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
};

export default function LoginPage() {
  return (
    <AuthPageShell
      title="أهلا بعودتك"
      description="سجل دخولك إلى حساب ولي الأمر لمتابعة منتجاتك التعليمية"
      eyebrow="تسجيل الدخول"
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
        <Link className="auth-secondary-link auth-secondary-link--start" href="/forgot-password">
          هل تحتاج إلى استعادة حسابك؟
        </Link>
        <button className="button button--primary auth-submit" type="button" disabled>
          إرسال رمز الدخول
          <ArrowLeft aria-hidden="true" size={18} />
        </button>
      </form>
      <p className="auth-form-note">
        تسجيل الدخول بالبريد الإلكتروني، وسيصل رمز التحقق بعد تفعيل الخدمة
      </p>
      <p className="auth-switch">
        ليس لديك حساب؟
        <Link href="/signup"> أنشئ حساب ولي الأمر</Link>
      </p>
    </AuthPageShell>
  );
}
