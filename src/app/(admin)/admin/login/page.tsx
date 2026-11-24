import type { Metadata } from "next";
import Link from "next/link";
import { buttonOutline, sectionKicker } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "دخول الإدارة",
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-[65vh] place-items-center px-6 py-12">
      <section className="w-full max-w-[560px] rounded-[28px] border border-border-soft bg-surface-card p-[clamp(28px,5vw,48px)] text-center shadow-lughaty-card">
        <span className={sectionKicker}>إدارة لغتي</span>
        <h1 className="my-[10px] text-[clamp(25px,4vw,34px)] leading-[1.5] text-palette-navy">تسجيل دخول الإدارة</h1>
        <p className="mb-6 mt-0 text-text-muted">صفحة الإدارة منفصلة عن حسابات أولياء الأمور، وهي قيد الإعداد</p>
        <Link className={buttonOutline} href="/">العودة إلى الموقع</Link>
      </section>
    </main>
  );
}
