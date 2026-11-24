import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "دخول الإدارة",
};

export default function AdminLoginPage() {
  return (
    <main className="admin-placeholder-page">
      <section className="admin-placeholder-card">
        <span className="section-kicker">إدارة لغتي</span>
        <h1>تسجيل دخول الإدارة</h1>
        <p>صفحة الإدارة منفصلة عن حسابات أولياء الأمور، وهي قيد الإعداد</p>
        <Link className="button button--outline" href="/">العودة إلى الموقع</Link>
      </section>
    </main>
  );
}
