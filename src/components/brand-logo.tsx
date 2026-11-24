import Link from "next/link";
import type { BrandLogoProps } from "@/types/app";

export function BrandLogo({ compact = false, inverted = false }: BrandLogoProps) {
  return (
    <Link
      className="inline-flex shrink-0 items-center gap-[9px] max-[280px]:gap-1"
      href="/"
      aria-label="لغتي - الصفحة الرئيسية"
    >
      <span
        className={`grid place-items-center text-palette-teal ${compact ? "h-10 w-10" : "h-12 w-12 max-[760px]:h-[42px] max-[760px]:w-[42px]"} max-[280px]:h-9 max-[280px]:w-9`}
        aria-hidden="true"
      >
        <svg className="h-full w-full" viewBox="0 0 52 52">
          <path
            d="M7 13.5c6.8-2.6 13-1.6 19 2.5v24c-6-4-12.2-5.1-19-2.5v-24Z"
            fill="var(--palette-teal)"
          />
          <path
            d="M45 13.5c-6.8-2.6-13-1.6-19 2.5v24c6-4 12.2-5.1 19-2.5v-24Z"
            fill="var(--palette-teal)"
            opacity=".7"
          />
          <path
            d="M11 19c4.2-1 7.8-.3 11.5 1.7M11 25c4.2-1 7.8-.3 11.5 1.7"
            fill="none"
            stroke="var(--color-white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="M41 19c-4.2-1-7.8-.3-11.5 1.7M41 25c-4.2-1-7.8-.3-11.5 1.7"
            fill="none"
            stroke="var(--color-white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="m26 4 2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.4-4.4 2.4.8-5-3.6-3.5 5-.7L26 4Z"
            fill="var(--palette-orange)"
          />
        </svg>
      </span>
      <span
        className={`grid font-black leading-none ${inverted ? "text-app-primary-text" : "text-palette-navy"} ${compact ? "text-[22px]" : "text-[26px] max-[760px]:text-[23px] max-[430px]:text-[21px]"} max-[280px]:text-[18px]`}
      >
        لغتي
        <small
          className={`mt-[5px] font-semibold tracking-[0.02em] ${inverted ? "text-app-primary-text" : "text-text-muted"} ${compact ? "text-[10px]" : "text-[10px] max-[430px]:text-[9px]"} max-[280px]:hidden`}
        >
          نتعلم ونلعب
        </small>
      </span>
    </Link>
  );
}
