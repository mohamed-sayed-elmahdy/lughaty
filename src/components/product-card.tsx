import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { RiyalPrice } from "@/components/riyal-price";
import type { ProductCardProps, ProductTone } from "@/types/product";

export function ProductCard({ product }: ProductCardProps) {
  const toneStyles: Record<ProductTone, { art: string; book: string; grade: string }> = {
    sky: {
      art: "bg-surface-sky",
      book: "text-palette-teal",
      grade: "bg-surface-sky text-palette-teal",
    },
    yellow: {
      art: "bg-surface-yellow",
      book: "rotate-[5deg] text-palette-yellow-deep",
      grade: "bg-surface-yellow text-palette-yellow-deep",
    },
    orange: {
      art: "bg-surface-orange",
      book: "text-palette-orange",
      grade: "bg-surface-orange text-palette-orange-deep",
    },
    teal: {
      art: "bg-surface-teal",
      book: "rotate-[5deg] text-palette-teal-deep",
      grade: "bg-surface-teal text-palette-teal-deep",
    },
  };
  const tone = toneStyles[product.tone];

  return (
    <article className="overflow-hidden rounded-[20px] border border-border-soft bg-surface-card shadow-[0_8px_26px_color-mix(in_srgb,var(--palette-navy)_5%,transparent)] transition-[transform,box-shadow,border-color] duration-[180ms] ease-[ease] hover:-translate-y-[5px] hover:border-palette-teal/35 hover:shadow-lughaty-card max-[760px]:rounded-[17px] motion-reduce:animate-none motion-reduce:transition-none">
      <div className={`relative grid h-[156px] place-items-center overflow-hidden ${tone.art} max-[760px]:h-[125px] max-[430px]:h-[104px]`} aria-hidden="true">
        <span className="absolute -top-[29px] left-[30px] h-[91px] w-[91px] rounded-full bg-palette-yellow/44" />
        <span className="absolute bottom-[22px] right-6 h-[17px] w-[17px] rounded-full bg-palette-teal/24" />
        <span className="absolute right-[59px] top-[35px] h-[10px] w-[10px] rounded-full bg-palette-orange/40" />
        <span className="absolute right-[33px] top-[21px] text-[69px] font-black leading-none text-palette-navy/13">{product.symbol}</span>
        <span className={`relative z-[1] grid h-[67px] w-[83px] -rotate-[5deg] place-items-center rounded-[18px] bg-[color-mix(in_srgb,var(--color-white)_86%,transparent)] text-palette-teal shadow-[0_9px_19px_color-mix(in_srgb,var(--palette-navy)_12%,transparent)] max-[430px]:h-[54px] max-[430px]:w-[65px] ${tone.book}`}>
          <svg className="h-[38px] w-[46px] max-[430px]:w-[38px]" viewBox="0 0 48 36">
            <path d="M3 5c7-2 14-.8 21 3v23c-7-3.8-14-5-21-3V5Zm42 0c-7-2-14-.8-21 3v23c7-3.8 14-5 21-3V5Z" fill="currentColor" />
            <path d="M8 11c4-.7 8-.2 12 1.5M8 17c4-.7 8-.2 12 1.5M40 11c-4-.7-8-.2-12 1.5M40 17c-4-.7-8-.2-12 1.5" fill="none" stroke="var(--color-white)" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </span>
        <span className="absolute bottom-[11px] right-3 rounded-full border border-palette-navy/6 bg-[color-mix(in_srgb,var(--color-white)_91%,transparent)] px-[10px] py-1 text-[10px] font-extrabold text-text-muted max-[430px]:bottom-[7px] max-[430px]:right-[7px] max-[430px]:px-[7px] max-[430px]:py-[3px] max-[430px]:text-[9px]">{product.termLabel}</span>
      </div>
      <div className="px-[17px] pb-[15px] pt-[17px] max-[760px]:px-3 max-[760px]:py-[13px] max-[430px]:px-[9px] max-[430px]:py-[11px]">
        <span className={`inline-block rounded-[7px] px-2 py-[3px] text-[10px] font-extrabold ${tone.grade}`}>{product.gradeLabel}</span>
        <h3 className="mb-0 mt-[10px] text-base font-black leading-[1.5] text-palette-navy max-[760px]:text-[14px] max-[430px]:text-xs">{product.grade}</h3>
        <p className="m-0 text-xs text-text-muted max-[430px]:text-[10px]">{product.term}</p>
        <div className="mt-[15px] flex items-center gap-[10px] text-[11px] text-text-muted max-[760px]:gap-[6px] max-[760px]:text-[10px] max-[430px]:mt-[10px] max-[430px]:flex-wrap max-[430px]:text-[9px]">
          <span><strong className="text-xs text-palette-navy max-[430px]:text-[10px]">{product.gameCount}</strong> ألعاب</span>
          <span className="h-[3px] w-[3px] rounded-full bg-border-muted" aria-hidden="true" />
          <span><strong className="text-xs text-palette-navy max-[430px]:text-[10px]">{product.stageCount}</strong> مرحلة</span>
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-border-soft pt-[13px]">
          <div className="grid gap-px">
            <span className="text-[10px] text-text-soft max-[430px]:text-[9px]">يبدأ من</span>
            <RiyalPrice amount={product.price} />
          </div>
          <Link
            className="grid h-[34px] w-[34px] place-items-center rounded-[11px] bg-palette-navy text-surface-card transition-[background-color,transform] duration-[160ms] ease-[ease] hover:-translate-x-0.5 hover:bg-palette-teal max-[760px]:h-[30px] max-[760px]:w-[30px] max-[430px]:h-[27px] max-[430px]:w-[27px]"
            href={`/products/${product.id}`}
            aria-label={`تفاصيل ${product.grade}، ${product.term}`}
          >
            <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </article>
  );
}
