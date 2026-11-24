import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "لوحة الإدارة",
};

export default function AdminDashboardPage() {
  return (
    <main className="admin-placeholder-page">
      <section className="admin-placeholder-card">
        <span className="section-kicker">إدارة لغتي</span>
        <h1>لوحة الإدارة قيد الإعداد</h1>
        <p>سيتم بناء أدوات إدارة المنتجات والمحتوى بعد اعتماد تفاصيلها</p>
        <Link className="button button--primary" href="/admin/login">تسجيل دخول الإدارة</Link>
      </section>
    </main>
  );
}
