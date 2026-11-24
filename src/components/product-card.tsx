import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { RiyalPrice } from "@/components/riyal-price";
import type { ProductCardProps } from "@/types/product";

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={`product-card product-card--${product.tone}`}>
      <div className="product-card-art" aria-hidden="true">
        <span className="art-sun" />
        <span className="art-dot art-dot--one" />
        <span className="art-dot art-dot--two" />
        <span className="art-letter">{product.symbol}</span>
        <span className="art-book">
          <svg viewBox="0 0 48 36">
            <path d="M3 5c7-2 14-.8 21 3v23c-7-3.8-14-5-21-3V5Zm42 0c-7-2-14-.8-21 3v23c7-3.8 14-5 21-3V5Z" fill="currentColor" />
            <path d="M8 11c4-.7 8-.2 12 1.5M8 17c4-.7 8-.2 12 1.5M40 11c-4-.7-8-.2-12 1.5M40 17c-4-.7-8-.2-12 1.5" fill="none" stroke="var(--color-white)" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </span>
        <span className="term-badge">{product.termLabel}</span>
      </div>
      <div className="product-card-body">
        <span className="grade-label">{product.gradeLabel}</span>
        <h3>{product.grade}</h3>
        <p className="product-term">{product.term}</p>
        <div className="product-meta">
          <span><strong>{product.gameCount}</strong> ألعاب</span>
          <span className="meta-divider" aria-hidden="true" />
          <span><strong>{product.stageCount}</strong> مرحلة</span>
        </div>
        <div className="product-card-bottom">
          <div className="product-price">
            <span>يبدأ من</span>
            <RiyalPrice amount={product.price} />
          </div>
          <Link
            className="product-card-link"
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
