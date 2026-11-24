import Image from "next/image";
import type { RiyalPriceProps } from "@/types/product";

export function RiyalPrice({ amount, className = "" }: RiyalPriceProps) {
  return (
    <span
      className={`inline-flex items-center gap-[5px] whitespace-nowrap text-[20px] font-black leading-[1.2] text-palette-navy max-[430px]:text-[17px] ${className}`}
      dir="rtl"
      aria-label={`${amount} ريال سعودي`}
    >
      <span>{new Intl.NumberFormat("ar-SA").format(amount)}</span>
      <Image
        className="h-5 w-[18px] shrink-0 object-contain max-[430px]:h-[17px] max-[430px]:w-[15px]"
        src="/images/saudi-riyal.png"
        alt=""
        aria-hidden="true"
        width={18}
        height={20}
      />
    </span>
  );
}
