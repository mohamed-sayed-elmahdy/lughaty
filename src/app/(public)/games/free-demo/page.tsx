import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";

export const metadata: Metadata = {
  title: "جرب أول لعبة مجانا",
  description: "تعرف على مساحة اللعبة المجانية القادمة من لغتي",
};

export default function FreeDemoPage() {
  return (
    <main className="free-game-page">
      <section className="free-game-card">
        <span className="free-game-icon" aria-hidden="true">
          <Gamepad2 size={34} strokeWidth={1.8} />
        </span>
        <span className="section-kicker">تجربة مجانية</span>
        <h1>اللعبة المجانية قيد التجهيز</h1>
        <p>
          نعمل على تجهيز أول لعبة مجانية من لغتي لتجربها العائلة
          ستتاح اللعبة هنا بعد اكتمال تصميمها وبرمجتها
        </p>
        <Link className="button button--primary" href="/#products">
          اكتشف المنتجات
          <ArrowLeft aria-hidden="true" size={18} />
        </Link>
      </section>
    </main>
  );
}
