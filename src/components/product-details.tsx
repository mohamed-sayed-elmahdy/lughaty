import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Sparkles, TrendingUp } from "lucide-react";
import { RiyalPrice } from "@/components/riyal-price";
import { getProduct } from "@/data/products";
import type { ProductDetailsProps } from "@/types/product";

export async function ProductDetails({ params }: ProductDetailsProps) {
  const { productId } = await params;
  const product = getProduct(productId);

  if (!product) {
    notFound();
  }

  return (
    <>
      <nav className="breadcrumbs" aria-label="مسار التنقل">
        <Link href="/#home">الرئيسية</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#products">المنتجات</Link>
        <span aria-hidden="true">/</span>
        <span>{product.gradeLabel}</span>
      </nav>

      <section className={`detail-hero detail-hero--${product.tone}`}>
        <div className="detail-copy">
          <span className="detail-pill">{product.term}</span>
          <h1>{product.grade}</h1>
          <p>{product.description}</p>
          <div className="detail-price-row">
            <span className="detail-price-label">سعر المنتج</span>
            <RiyalPrice amount={product.price} />
          </div>
          <Link className="button button--primary" href="/#products">
            العودة إلى المنتجات
            <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
          </Link>
          <div className="detail-account-links">
            <Link href="/signup">إنشاء حساب ولي الأمر</Link>
            <Link href="/login">لديك حساب؟ سجل الدخول</Link>
          </div>
        </div>
        <div className="detail-image-wrap">
          <Image
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
            alt="أطفال يتعلمون في بيئة تعليمية تفاعلية"
            fill
            loading="eager"
            sizes="(max-width: 760px) 90vw, 43vw"
            unoptimized
          />
          <span className="detail-image-sticker" aria-hidden="true">{product.symbol}</span>
        </div>
      </section>

      <section className="detail-content-grid">
        <div className="detail-games">
          <span className="section-kicker">ماذا ينتظر طفلك؟</span>
          <h2>ألعاب ومراحل للتعلم والاكتشاف</h2>
          <p className="detail-section-description">
            تعلم تفاعلي يتدرج من الخطوات الأولى إلى تحديات أكثر تنوعا
          </p>
          <div className="game-list">
            {product.games.map((game, index) => (
              <article className="game-list-item" key={game}>
                <span className={`game-number game-number--${product.tone}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong>{game}</strong>
                  <small>لعبة تعليمية تفاعلية</small>
                </span>
                <Sparkles className="game-sparkle" aria-hidden="true" size={16} />
              </article>
            ))}
          </div>
        </div>
        <aside className="detail-facts">
          <h2>رحلة تعلم متكاملة</h2>
          <div className="fact-row">
            <span className="fact-icon fact-icon--sky" aria-hidden="true">
              <Sparkles size={17} />
            </span>
            <span>
              <strong>{product.gameCount} ألعاب تعليمية</strong>
              <small>أنشطة متنوعة ضمن المنتج</small>
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-icon fact-icon--yellow" aria-hidden="true">
              <TrendingUp size={17} />
            </span>
            <span>
              <strong>{product.stageCount} مرحلة</strong>
              <small>تقدم متدرج خطوة بخطوة</small>
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-icon fact-icon--orange" aria-hidden="true">
              <Clock3 size={17} />
            </span>
            <span>
              <strong>{product.durationDays} يوما</strong>
              <small>مدة الوصول المقترحة</small>
            </span>
          </div>
          <div className="fact-price">
            <span>سعر المنتج</span>
            <RiyalPrice amount={product.price} />
          </div>
        </aside>
      </section>
    </>
  );
}
