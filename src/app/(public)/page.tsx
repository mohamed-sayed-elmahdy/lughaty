import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, Gamepad2, Heart, Sparkles, TrendingUp } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { learningBenefits } from "@/data/home";
import { products } from "@/data/products";

const benefitIcons = {
  sparkles: Sparkles,
  trending: TrendingUp,
  heart: Heart,
};

export default function Home() {
  return (
      <main>
        <section className="hero-section" id="home">
          <div className="hero-decoration hero-decoration--one" aria-hidden="true" />
          <div className="hero-decoration hero-decoration--two" aria-hidden="true" />
          <div className="page-container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-sparkle" aria-hidden="true">✦</span>
                تعلم ممتع، وخطوات تصنع الفرق
              </span>
              <h1 className="hero-title">
                مع <span>لغتي</span>،
                <br />
                كل يوم <span className="hero-title__highlight">حكاية تعلم</span>
              </h1>
              <p className="hero-description">
                نحول مفاهيم المنهج السعودي الرسمي إلى ألعاب وأنشطة فنية تفاعلية،
                ليتعلم الطفل بطريقة ممتعة بعيدا عن التلقين التقليدي
              </p>
              <div className="hero-actions">
                <Link className="button button--primary" href="/games/free-demo">
                  جرب أول لعبة مجانا
                  <Gamepad2 aria-hidden="true" size={18} strokeWidth={2.2} />
                </Link>
                <Link className="button button--outline" href="#products">
                  اكتشف المنتجات
                  <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
                </Link>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-hidden="true">
                  <span>ل</span>
                  <span>ع</span>
                  <span>م</span>
                </div>
                <p>
                  <strong>مساحة تعليمية واحدة</strong>
                  <span>للعب، والتعلم، والتقدم</span>
                </p>
              </div>
            </div>

            <div className="hero-art">
              <div className="hero-image-frame">
                <Image
                  className="hero-image"
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85"
                  alt="طفلة تستمتع بوقت تعليمي مليء بالاكتشاف"
                  fill
                  loading="eager"
                  sizes="(max-width: 760px) 90vw, 46vw"
                  unoptimized
                />
                <div className="hero-image-wash" aria-hidden="true" />
                <div className="floating-note floating-note--letter" aria-hidden="true">
                  <span>أ</span>
                  <small>أتعلم</small>
                </div>
                <div className="floating-note floating-note--star" aria-hidden="true">
                  <span>★</span>
                  <small>أبدع!</small>
                </div>
              </div>
              <div className="hero-orbit hero-orbit--one" aria-hidden="true">✦</div>
              <div className="hero-orbit hero-orbit--two" aria-hidden="true">●</div>
              <div className="hero-caption">
                <span className="caption-icon" aria-hidden="true">✿</span>
                <span>
                  <strong>كل مرحلة إنجاز جديد</strong>
                  <small>تعلم يناسب إيقاع طفلك</small>
                </span>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#products" aria-label="انتقل إلى المنتجات">
            <ArrowDown aria-hidden="true" size={17} />
          </a>
        </section>

        <section className="products-section section-space" id="products">
          <div className="page-container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">اختر رحلة التعلم</span>
                <h2>منتجات تناسب كل فصل</h2>
                <p>
                  اختر الصف والفصل، ودع طفلك يكتشف التعلم بطريقة جديدة
                </p>
              </div>
              <span className="product-count">
                <strong>٤</strong>
                منتجات تعليمية
              </span>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <p className="products-note">
              اختر منتجا لمعرفة المزيد عن محتواه التعليمي
            </p>
          </div>
        </section>

        <section className="about-section section-space" id="about">
          <div className="page-container about-grid">
            <div className="about-copy">
              <span className="section-kicker">فكرة لغتي</span>
              <h2>
                لأن التعلم
                <br />
                <span>يستحق أن يكون ممتعا</span>
              </h2>
              <p>
                تجمع لغتي بين ألعاب وفنون تعليمية مستندة إلى المنهج السعودي
                الرسمي، لتجعل التعلم بعيدا عن الأساليب التقليدية، مع مراحل
                متدرجة تتيح لولي الأمر متابعة رحلة الطفل بسهولة
              </p>
              <Link className="button button--outline" href="#products">
                ابدأ من المنتجات
                <ArrowLeft aria-hidden="true" size={17} strokeWidth={2.2} />
              </Link>
            </div>
            <div className="benefits-grid">
              {learningBenefits.map((benefit) => {
                const BenefitIcon = benefitIcons[benefit.icon];

                return (
                  <article className={`benefit-card ${benefit.tone}`} key={benefit.number}>
                    <span className="benefit-icon" aria-hidden="true">
                      <BenefitIcon size={22} strokeWidth={2} />
                    </span>
                    <span className="benefit-number">{benefit.number}</span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="closing-section">
          <div className="page-container closing-card">
            <div className="closing-spark closing-spark--one" aria-hidden="true">✦</div>
            <div className="closing-spark closing-spark--two" aria-hidden="true">✧</div>
            <div>
              <span className="closing-kicker">رحلة طفلك تبدأ بخطوة</span>
              <h2>مستعدين نلعب ونتعلم؟</h2>
              <p>اختر المنتج المناسب، واكتشف عالما من التعلم الممتع</p>
            </div>
            <Link className="button button--light" href="#products">
              استكشف المنتجات
              <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
            </Link>
          </div>
        </section>
      </main>
  );
}
