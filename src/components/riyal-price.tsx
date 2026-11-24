import Image from "next/image";
import type { RiyalPriceProps } from "@/types/product";

export function RiyalPrice({ amount }: RiyalPriceProps) {
  return (
    <span className="riyal-price" dir="rtl" aria-label={`${amount} ريال سعودي`}>
      <span>{new Intl.NumberFormat("ar-SA").format(amount)}</span>
      <Image
        className="riyal-symbol"
        src="/images/saudi-riyal.png"
        alt=""
        aria-hidden="true"
        width={18}
        height={20}
      />
    </span>
  );
}
