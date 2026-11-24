import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonPrimary, sectionKicker } from "@/styles/tailwind";

export default function NotFound() {
  return (
      <main className="grid min-h-[55vh] place-content-center px-6 py-10 text-center">
        <div>
          <span className={sectionKicker}>لم نعثر على هذه الصفحة</span>
          <h1 className="mb-[10px] mt-0 text-[40px] font-black text-palette-navy">المنتج غير موجود</h1>
          <p className="mb-5 mt-0 text-text-muted">يمكنك العودة إلى المنتجات واختيار رحلة تعلم أخرى</p>
          <Link className={buttonPrimary} href="/#products">
            العودة إلى المنتجات
            <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
          </Link>
        </div>
      </main>
  );
}
