import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { buttonPrimary, sectionKicker } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "جرب أول لعبة مجانا",
  description: "تعرف على مساحة اللعبة المجانية القادمة من لغتي",
};

export default function FreeDemoPage() {
  return (
    <main className="grid min-h-[65vh] place-items-center bg-[radial-gradient(circle_at_15%_20%,var(--surface-yellow)_0,transparent_22%),var(--app-surface)] px-6 py-12">
      <section className="grid w-full max-w-[560px] justify-items-center rounded-[28px] border border-border-soft bg-surface-card p-[clamp(28px,5vw,48px)] text-center shadow-lughaty-card">
        <span className="mb-5 grid h-[76px] w-[76px] place-items-center rounded-3xl bg-surface-sky text-palette-teal" aria-hidden="true">
          <Gamepad2 size={34} strokeWidth={1.8} />
        </span>
        <span className={sectionKicker}>تجربة مجانية</span>
        <h1 className="my-3 text-[clamp(25px,4vw,34px)] font-black leading-[1.5] text-palette-navy">اللعبة المجانية قيد التجهيز</h1>
        <p className="mb-6 mt-0 text-text-muted">
          نعمل على تجهيز أول لعبة مجانية من لغتي لتجربها العائلة
          ستتاح اللعبة هنا بعد اكتمال تصميمها وبرمجتها
        </p>
        <Link className={buttonPrimary} href="/#products">
          اكتشف المنتجات
          <ArrowLeft aria-hidden="true" size={18} />
        </Link>
      </section>
    </main>
  );
}
