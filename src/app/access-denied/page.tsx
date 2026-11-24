import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "لا تملك صلاحية الوصول",
};

export default function AccessDeniedPage() {
  return (
    <main className="access-denied-page">
      <section className="access-denied-card">
        <span className="access-denied-icon" aria-hidden="true">
          <ShieldAlert size={30} />
        </span>
        <span className="section-kicker">الوصول غير متاح</span>
        <h1>لا تملك صلاحية الوصول إلى هذا المحتوى</h1>
        <p>ارجع إلى الصفحات المتاحة أو تواصل معنا إذا كنت تعتقد أن هذا حدث بالخطأ</p>
        <div className="access-denied-actions">
          <Link className="button button--primary" href="/">
            العودة إلى الرئيسية
            <ArrowLeft aria-hidden="true" size={18} />
          </Link>
          <Link className="text-link" href="/contact">تواصل معنا</Link>
        </div>
      </section>
    </main>
  );
}
