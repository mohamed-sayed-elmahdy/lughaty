import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Sparkles, TrendingUp } from "lucide-react";
import { RiyalPrice } from "@/components/riyal-price";
import { getProduct } from "@/data/products";
import type { ProductDetailsProps, ProductTone } from "@/types/product";
import { buttonPrimary, sectionKicker } from "@/styles/tailwind";

export async function ProductDetails({ params }: ProductDetailsProps) {
  const { productId } = await params;
  const product = getProduct(productId);

  if (!product) {
    notFound();
  }

  const toneStyles: Record<ProductTone, { hero: string; gameNumber: string }> = {
    sky: { hero: "bg-app-surface", gameNumber: "bg-surface-sky text-palette-teal" },
    yellow: { hero: "bg-surface-yellow", gameNumber: "bg-surface-yellow text-palette-yellow-deep" },
    orange: { hero: "bg-surface-orange-soft", gameNumber: "bg-surface-orange text-palette-orange-deep" },
    teal: { hero: "bg-surface-teal", gameNumber: "bg-surface-teal text-palette-teal-deep" },
  };
  const tone = toneStyles[product.tone];

  return (
    <>
      <nav className="mb-[22px] flex items-center gap-[10px] text-xs text-text-soft max-[430px]:gap-[6px] max-[430px]:text-[10px]" aria-label="مسار التنقل">
        <Link className="hover:text-palette-teal" href="/#home">الرئيسية</Link>
        <span aria-hidden="true">/</span>
        <Link className="hover:text-palette-teal" href="/#products">المنتجات</Link>
        <span aria-hidden="true">/</span>
        <span>{product.gradeLabel}</span>
      </nav>

      <section className={`grid grid-cols-[1.05fr_0.95fr] items-center gap-12 overflow-hidden rounded-[28px] border border-border-soft p-[35px] max-[760px]:grid-cols-1 max-[760px]:gap-4 max-[760px]:p-5 ${tone.hero}`}>
        <div className="px-[10px] py-[15px] max-[760px]:px-[3px] max-[760px]:py-[7px]">
          <span className="inline-block rounded-full border border-palette-teal/17 bg-[color-mix(in_srgb,var(--color-white)_75%,transparent)] px-3 py-[6px] text-xs font-extrabold text-palette-teal">{product.term}</span>
          <h1 className="mb-[10px] mt-4 text-[clamp(31px,4vw,48px)] font-black leading-[1.35] text-palette-navy max-[430px]:text-[31px]">{product.grade}</h1>
          <p className="m-0 max-w-[470px] text-[15px] leading-[1.95] text-text-muted">{product.description}</p>
          <div className="mb-5 mt-[22px] flex items-center gap-[15px]">
            <span className="text-[13px] font-bold text-text-muted">سعر المنتج</span>
            <RiyalPrice amount={product.price} className="text-[25px] max-[430px]:text-[25px]" />
          </div>
          <Link className={buttonPrimary} href="/#products">
            العودة إلى المنتجات
            <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
          </Link>
          <div className="mt-[18px] flex flex-wrap items-center gap-[14px] text-xs font-extrabold">
            <Link className="text-palette-teal" href="/signup">إنشاء حساب ولي الأمر</Link>
            <Link className="text-text-muted" href="/login">لديك حساب؟ سجل الدخول</Link>
          </div>
        </div>
        <div className="relative min-h-[335px] overflow-hidden rounded-[22px] border-[8px] border-[color-mix(in_srgb,var(--color-white)_85%,transparent)] bg-palette-sky shadow-[0_14px_38px_color-mix(in_srgb,var(--palette-navy)_11%,transparent)] max-[760px]:order-first max-[760px]:min-h-[260px] max-[430px]:min-h-[220px]">
          <Image
            className="object-cover"
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
            alt="أطفال يتعلمون في بيئة تعليمية تفاعلية"
            fill
            loading="eager"
            sizes="(max-width: 760px) 90vw, 43vw"
            unoptimized
          />
          <span className="absolute bottom-[15px] right-[17px] grid h-[54px] w-[54px] place-items-center rounded-[17px] border-[3px] border-token-white bg-palette-yellow text-[27px] font-black text-palette-navy" aria-hidden="true">{product.symbol}</span>
        </div>
      </section>

      <section className="mt-[55px] grid grid-cols-[1.35fr_0.65fr] gap-[35px] max-[760px]:mt-[39px] max-[760px]:grid-cols-1 max-[760px]:gap-[25px]">
        <div>
          <span className={sectionKicker}>ماذا ينتظر طفلك؟</span>
          <h2 className="mb-[5px] mt-2 text-[25px] font-black text-palette-navy">ألعاب ومراحل للتعلم والاكتشاف</h2>
          <p className="m-0 text-[13px] text-text-soft">
            تعلم تفاعلي يتدرج من الخطوات الأولى إلى تحديات أكثر تنوعا
          </p>
          <div className="mt-[23px] grid gap-[10px]">
            {product.games.map((game, index) => (
              <article className="flex items-center gap-[13px] rounded-[15px] border border-border-soft bg-token-white px-[15px] py-[13px]" key={game}>
                <span className={`grid h-[41px] w-[41px] shrink-0 place-items-center rounded-[13px] text-xs font-black ${tone.gameNumber}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid">
                  <strong className="text-[13px] text-palette-navy">{game}</strong>
                  <small className="text-[11px] text-text-soft">لعبة تعليمية تفاعلية</small>
                </span>
                <Sparkles className="ms-auto text-palette-orange" aria-hidden="true" size={16} />
              </article>
            ))}
          </div>
        </div>
        <aside className="self-start rounded-[20px] border border-border-soft bg-token-white p-5 shadow-[0_9px_28px_color-mix(in_srgb,var(--palette-navy)_4%,transparent)] max-[760px]:order-first">
          <h2 className="mb-[15px] mt-0 text-[19px] font-black text-palette-navy">رحلة تعلم متكاملة</h2>
          <div className="flex items-center gap-[11px] border-b border-border-soft py-[11px]">
            <span className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-xl bg-surface-sky text-palette-teal">
              <Sparkles size={17} />
            </span>
            <span className="grid">
              <strong className="text-xs text-palette-navy">{product.gameCount} ألعاب تعليمية</strong>
              <small className="text-[10px] text-text-soft">أنشطة متنوعة ضمن المنتج</small>
            </span>
          </div>
          <div className="flex items-center gap-[11px] border-b border-border-soft py-[11px]">
            <span className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-xl bg-surface-yellow text-palette-yellow-deep">
              <TrendingUp size={17} />
            </span>
            <span className="grid">
              <strong className="text-xs text-palette-navy">{product.stageCount} مرحلة</strong>
              <small className="text-[10px] text-text-soft">تقدم متدرج خطوة بخطوة</small>
            </span>
          </div>
          <div className="flex items-center gap-[11px] border-b border-border-soft py-[11px]">
            <span className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-xl bg-surface-orange text-palette-orange">
              <Clock3 size={17} />
            </span>
            <span className="grid">
              <strong className="text-xs text-palette-navy">{product.durationDays} يوما</strong>
              <small className="text-[10px] text-text-soft">مدة الوصول المقترحة</small>
            </span>
          </div>
          <div className="flex items-center justify-between pt-4 text-xs font-bold text-text-muted">
            <span>سعر المنتج</span>
            <RiyalPrice amount={product.price} />
          </div>
        </aside>
      </section>
    </>
  );
}
