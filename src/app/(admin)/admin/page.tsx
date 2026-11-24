import type { Metadata } from "next";
import Link from "next/link";
import { buttonPrimary, sectionKicker } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "لوحة الإدارة",
};

export default function AdminDashboardPage() {
  return (
    <main className="grid min-h-[65vh] place-items-center px-6 py-12">
      <section className="w-full max-w-[560px] rounded-[28px] border border-border-soft bg-surface-card p-[clamp(28px,5vw,48px)] text-center shadow-lughaty-card">
        <span className={sectionKicker}>إدارة لغتي</span>
        <h1 className="my-[10px] text-[clamp(25px,4vw,34px)] leading-[1.5] text-palette-navy">لوحة الإدارة قيد الإعداد</h1>
        <p className="mb-6 mt-0 text-text-muted">سيتم بناء أدوات إدارة المنتجات والمحتوى بعد اعتماد تفاصيلها</p>
        <Link className={buttonPrimary} href="/admin/login">تسجيل دخول الإدارة</Link>
      </section>
    </main>
  );
}
