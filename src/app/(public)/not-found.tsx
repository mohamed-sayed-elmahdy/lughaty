import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
      <main className="not-found">
        <div>
          <span className="section-kicker">لم نعثر على هذه الصفحة</span>
          <h1>المنتج غير موجود</h1>
          <p>يمكنك العودة إلى المنتجات واختيار رحلة تعلم أخرى</p>
          <Link className="button button--primary" href="/#products">
            العودة إلى المنتجات
            <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
          </Link>
        </div>
      </main>
  );
}
