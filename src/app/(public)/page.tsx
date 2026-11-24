import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, Gamepad2, Heart, Sparkles, TrendingUp } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { learningBenefits } from "@/data/home";
import { products } from "@/data/products";
import {
  buttonLight,
  buttonOutline,
  buttonPrimary,
  pageContainer,
  sectionKicker,
} from "@/styles/tailwind";

const benefitIcons = {
  sparkles: Sparkles,
  trending: TrendingUp,
  heart: Heart,
};

export default function Home() {
  const benefitToneStyles = {
    sky: "bg-surface-sky text-palette-teal",
    yellow: "bg-surface-yellow text-palette-yellow-deep",
    orange: "bg-surface-orange text-palette-orange",
  } as const;
  const benefitPositions = [
    "min-[1024px]:right-0 min-[1024px]:top-[18px]",
    "min-[1024px]:left-0 min-[1024px]:top-[118px]",
    "min-[1024px]:right-0 min-[1024px]:top-[262px]",
  ];
  const benefitAnimationDelays = [
    "[animation-delay:-1.2s]",
    "[animation-delay:-3.4s]",
    "[animation-delay:-5.1s]",
  ];

  return (
      <main>
        <section
          className="relative overflow-hidden bg-[radial-gradient(ellipse_at_2%_12%,color-mix(in_srgb,var(--palette-sky)_25%,transparent),transparent_29%),linear-gradient(115deg,var(--surface-sky-soft)_0%,var(--surface-card)_47%,var(--surface-yellow)_100%)] py-[84px] pb-[104px] max-[760px]:py-[52px] max-[760px]:pb-[68px]"
          id="home"
        >
          <div className="absolute right-[38%] top-[-135px] h-[210px] w-[210px] rounded-full border border-dashed border-palette-teal/16" aria-hidden="true" />
          <div className="absolute bottom-[-155px] left-[19%] h-[270px] w-[270px] rounded-full border border-dashed border-palette-teal/16" aria-hidden="true" />
          <div className={`${pageContainer} relative z-[1] grid grid-cols-[1fr_0.94fr] items-center gap-[70px] max-[1000px]:gap-8 max-[760px]:grid-cols-1 max-[760px]:gap-[18px]`}>
            <div className="py-4 max-[760px]:text-center">
              <span className="inline-flex items-center gap-[9px] rounded-full border border-palette-teal/16 bg-[color-mix(in_srgb,var(--color-white)_82%,transparent)] px-[13px] py-[7px] text-[13px] font-extrabold text-palette-teal">
                <span className="text-palette-orange" aria-hidden="true">✦</span>
                تعلم ممتع، وخطوات تصنع الفرق
              </span>
              <h1 className="mb-[15px] mt-[23px] text-[clamp(42px,5vw,66px)] font-black leading-[1.3] tracking-[-0.045em] text-palette-navy max-[1000px]:text-[clamp(40px,6vw,58px)] max-[760px]:mt-[18px] max-[760px]:text-[clamp(39px,10vw,55px)] max-[430px]:text-[38px]">
                مع <span className="text-palette-teal">لغتي</span>،
                <br />
                كل يوم <span className="relative z-0 inline-block after:absolute after:inset-x-0 after:bottom-[7px] after:-z-10 after:h-[13px] after:rounded-[10px] after:bg-palette-yellow/49 after:content-['']">حكاية تعلم</span>
              </h1>
              <p className="m-0 max-w-[475px] text-[17px] leading-[1.95] text-text-muted max-[760px]:mx-auto max-[760px]:text-[15px]">
                نحول مفاهيم المنهج السعودي الرسمي إلى ألعاب وأنشطة فنية تفاعلية،
                ليتعلم الطفل بطريقة ممتعة بعيدا عن التلقين التقليدي
              </p>
              <div className="mt-[31px] flex items-center gap-[25px] max-[760px]:justify-center max-[760px]:gap-[18px] max-[430px]:gap-3">
                <Link className={`${buttonPrimary} max-[760px]:min-h-[47px] max-[760px]:gap-[10px] max-[760px]:px-4 max-[760px]:text-xs max-[430px]:px-3`} href="/games/free-demo">
                  جرب أول لعبة مجانا
                  <Gamepad2 aria-hidden="true" size={18} strokeWidth={2.2} />
                </Link>
                <Link className={`${buttonOutline} max-[760px]:min-h-[47px] max-[760px]:gap-[10px] max-[760px]:px-4 max-[760px]:text-xs max-[430px]:px-3`} href="#products">
                  اكتشف المنتجات
                  <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
                </Link>
              </div>
              <div className="mt-[42px] flex items-center gap-[14px] max-[760px]:mt-[26px] max-[760px]:justify-center">
                <div className="flex pl-1 [direction:ltr]" aria-hidden="true">
                  <span className="ml-[-5px] grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-token-white bg-palette-sky text-[13px] font-black text-palette-navy">ل</span>
                  <span className="ml-[-5px] grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-token-white bg-palette-yellow-light text-[13px] font-black text-palette-navy">ع</span>
                  <span className="ml-[-5px] grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-token-white bg-surface-orange-soft text-[13px] font-black text-palette-navy">م</span>
                </div>
                <p className="m-0 grid text-xs leading-[1.55] text-text-muted">
                  <strong className="text-[13px] text-palette-navy">مساحة تعليمية واحدة</strong>
                  <span>للعب، والتعلم، والتقدم</span>
                </p>
              </div>
            </div>

            <div className="relative grid min-h-[440px] place-items-center max-[1000px]:min-h-[380px] max-[760px]:mx-[15px] max-[760px]:min-h-[350px] max-[430px]:min-h-[300px]">
              <div className="relative h-[420px] w-full max-w-[470px] -rotate-[2deg] overflow-hidden rounded-[48%_48%_35%_35%_/_39%_39%_28%_28%] border-[10px] border-[color-mix(in_srgb,var(--color-white)_90%,transparent)] bg-surface-blue shadow-[0_24px_70px_color-mix(in_srgb,var(--palette-navy)_14%,transparent)] max-[1000px]:h-[360px] max-[760px]:h-[340px] max-[760px]:max-w-[390px] max-[430px]:h-[294px] max-[430px]:border-[7px]">
                <Image
                  className="object-cover object-center"
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85"
                  alt="طفلة تستمتع بوقت تعليمي مليء بالاكتشاف"
                  fill
                  loading="eager"
                  sizes="(max-width: 760px) 90vw, 46vw"
                  unoptimized
                />
                <div className="absolute inset-x-0 bottom-0 top-[40%] bg-[linear-gradient(transparent,color-mix(in_srgb,var(--palette-navy)_23%,transparent))]" aria-hidden="true" />
                <div className="absolute right-[-24px] top-[62px] grid h-[76px] min-w-[72px] rotate-[4deg] place-content-center rounded-[20px] border border-palette-navy/7 bg-surface-card text-center shadow-[0_14px_36px_color-mix(in_srgb,var(--palette-navy)_13%,transparent)] max-[760px]:right-[-17px]" aria-hidden="true">
                  <span className="text-[28px] font-black leading-[1.1] text-palette-teal">أ</span>
                  <small className="text-[10px] font-bold text-text-muted">أتعلم</small>
                </div>
                <div className="absolute bottom-[52px] left-[-21px] grid h-[76px] min-w-[72px] -rotate-[6deg] place-content-center rounded-[20px] border border-palette-navy/7 bg-surface-card text-center shadow-[0_14px_36px_color-mix(in_srgb,var(--palette-navy)_13%,transparent)] max-[760px]:left-[-12px]" aria-hidden="true">
                  <span className="text-[28px] font-black leading-[1.1] text-palette-orange">★</span>
                  <small className="text-[10px] font-bold text-text-muted">أبدع!</small>
                </div>
              </div>
              <div className="absolute left-[56px] top-6 -z-10 text-[40px] text-palette-orange" aria-hidden="true">✦</div>
              <div className="absolute bottom-[37px] right-[14px] -z-10 text-[28px] text-palette-sky" aria-hidden="true">●</div>
              <div className="absolute bottom-[18px] right-0 flex items-center gap-[11px] rounded-[17px] border border-palette-navy/5 bg-token-white px-[17px] py-3 shadow-[0_15px_35px_color-mix(in_srgb,var(--palette-navy)_11%,transparent)] max-[760px]:bottom-0 max-[760px]:right-[-8px] max-[430px]:origin-bottom-right max-[430px]:scale-90">
                <span className="grid h-[39px] w-[39px] place-items-center rounded-[13px] bg-surface-yellow-soft text-[22px] text-palette-orange" aria-hidden="true">✿</span>
                <span className="grid">
                  <strong className="text-xs text-palette-navy">كل مرحلة إنجاز جديد</strong>
                  <small className="text-[10px] text-text-soft">تعلم يناسب إيقاع طفلك</small>
                </span>
              </div>
            </div>
          </div>
          <a className="absolute bottom-[22px] right-1/2 grid h-[34px] w-[34px] translate-x-1/2 place-items-center rounded-full border border-palette-teal/23 text-palette-teal max-[760px]:hidden" href="#products" aria-label="انتقل إلى المنتجات">
            <ArrowDown aria-hidden="true" size={17} />
          </a>
        </section>

        <section className="bg-surface-card py-[104px] max-[760px]:py-[75px]" id="products">
          <div className={pageContainer}>
            <div className="mb-[33px] flex items-end justify-between gap-6 max-[760px]:items-start max-[430px]:flex-col max-[430px]:gap-[11px]">
              <div>
                <span className={sectionKicker}>اختر رحلة التعلم</span>
                <h2 className="mb-2 mt-[9px] text-[clamp(30px,3.4vw,42px)] font-black leading-[1.35] tracking-[-0.03em] text-palette-navy max-[760px]:text-[30px] max-[430px]:text-[28px]">منتجات تناسب كل فصل</h2>
                <p className="m-0 text-sm text-text-muted max-[760px]:max-w-[380px] max-[760px]:text-xs">
                  اختر الصف والفصل، ودع طفلك يكتشف التعلم بطريقة جديدة
                </p>
              </div>
              <span className="flex items-center gap-[10px] whitespace-nowrap rounded-[13px] border border-surface-sky bg-surface-sky-soft px-[14px] py-[10px] text-xs font-bold text-text-muted max-[760px]:gap-[6px] max-[760px]:px-[9px] max-[760px]:py-[7px] max-[760px]:text-[10px]">
                <strong className="text-[19px] text-palette-teal max-[760px]:text-base">٤</strong>
                منتجات تعليمية
              </span>
            </div>
            <div className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-2 max-[760px]:gap-[13px]">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <p className="mb-0 mt-[22px] text-center text-[11px] text-text-soft">
              اختر منتجا لمعرفة المزيد عن محتواه التعليمي
            </p>
          </div>
        </section>

        <section className="bg-[radial-gradient(circle_at_8%_85%,color-mix(in_srgb,var(--palette-yellow)_12%,transparent),transparent_22%),var(--app-surface)] py-[104px] max-[760px]:py-[75px]" id="about">
          <div className={`${pageContainer} grid grid-cols-[0.8fr_1.2fr] items-center gap-[72px] max-[1000px]:gap-9 max-[760px]:grid-cols-1 max-[760px]:gap-[35px]`}>
            <div className="max-[760px]:text-center">
              <span className={sectionKicker}>فكرة لغتي</span>
              <h2 className="mb-2 mt-[13px] text-[clamp(30px,3.4vw,42px)] font-black leading-[1.5] tracking-[-0.03em] text-palette-navy">
                لأن التعلم
                <br />
                <span className="text-palette-teal">يستحق أن يكون ممتعا</span>
              </h2>
              <p className="mb-[23px] mt-[13px] max-w-[420px] text-[15px] leading-[2] text-text-muted max-[760px]:mx-auto">
                تجمع لغتي بين ألعاب وفنون تعليمية مستندة إلى المنهج السعودي
                الرسمي، لتجعل التعلم بعيدا عن الأساليب التقليدية، مع مراحل
                متدرجة تتيح لولي الأمر متابعة رحلة الطفل بسهولة
              </p>
              <Link className={buttonOutline} href="#products">
                ابدأ من المنتجات
                <ArrowLeft aria-hidden="true" size={17} strokeWidth={2.2} />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 max-[1024px]:grid-cols-1 max-[1024px]:gap-5 min-[1024px]:relative min-[1024px]:block min-[1024px]:h-[500px]">
              {learningBenefits.map((benefit, index) => {
                const BenefitIcon = benefitIcons[benefit.icon];
                const position = benefitPositions[index];
                const benefitTone = benefitToneStyles[benefit.tone];

                return (
                  <article className={`relative min-h-[220px] overflow-hidden rounded-[20px] border border-palette-navy/5 bg-surface-card px-4 py-5 shadow-[0_8px_24px_color-mix(in_srgb,var(--palette-navy)_4%,transparent)] transition-[transform,box-shadow] duration-[180ms] ease-[ease] hover:shadow-[0_14px_30px_color-mix(in_srgb,var(--palette-navy)_9%,transparent)] animate-benefit-float motion-reduce:animate-none max-[1024px]:grid max-[1024px]:min-h-0 max-[1024px]:grid-cols-[42px_minmax(0,1fr)_28px] max-[1024px]:[grid-template-areas:'icon_title_number'_'icon_description_number'] max-[1024px]:items-center max-[1024px]:gap-x-[14px] max-[1024px]:px-[18px] max-[1024px]:py-[17px] min-[1024px]:absolute min-[1024px]:w-[49%] ${position} ${benefitAnimationDelays[index]}`} key={benefit.number}>
                    <span className={`grid h-[42px] w-[42px] place-items-center rounded-[14px] text-[23px] font-extrabold ${benefitTone} max-[1024px]:[grid-area:icon]`} aria-hidden="true">
                      <BenefitIcon size={22} strokeWidth={2} />
                    </span>
                    <span className="absolute left-5 top-[21px] text-[11px] font-extrabold text-text-faint max-[1024px]:static max-[1024px]:[grid-area:number] max-[1024px]:justify-self-end max-[1024px]:self-start">{benefit.number}</span>
                    <h3 className="mb-[5px] mt-[17px] text-base font-black text-palette-navy max-[1024px]:mb-[3px] max-[1024px]:mt-0 max-[1024px]:[grid-area:title] max-[1024px]:text-[13px]">{benefit.title}</h3>
                    <p className="m-0 text-xs leading-[1.8] text-text-muted max-[1024px]:[grid-area:description] max-[1024px]:text-[11px]">{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-surface-card py-[68px] max-[760px]:py-[45px]">
          <div className={`${pageContainer} relative flex min-h-[210px] items-center justify-between gap-6 overflow-hidden rounded-[27px] bg-[radial-gradient(circle_at_88%_12%,color-mix(in_srgb,var(--palette-sky)_27%,transparent),transparent_20%),linear-gradient(105deg,var(--palette-navy-hover),var(--palette-navy))] px-[58px] py-[42px] text-token-white max-[760px]:min-h-0 max-[760px]:items-start max-[760px]:flex-col max-[760px]:px-[25px] max-[760px]:py-[30px]`}>
            <div className="absolute left-[28%] top-[-20px] text-[75px] text-token-white/19" aria-hidden="true">✦</div>
            <div className="absolute bottom-[-18px] right-6 text-[100px] text-token-white/19" aria-hidden="true">✧</div>
            <div>
              <span className="text-xs font-extrabold text-palette-sky">رحلة طفلك تبدأ بخطوة</span>
              <h2 className="mb-[5px] mt-[5px] text-[clamp(25px,3vw,35px)] font-black leading-[1.4]">مستعدين نلعب ونتعلم؟</h2>
              <p className="m-0 text-[13px] text-[color-mix(in_srgb,var(--color-white)_73%,transparent)]">اختر المنتج المناسب، واكتشف عالما من التعلم الممتع</p>
            </div>
            <Link className={`${buttonLight} max-[760px]:min-h-[45px]`} href="#products">
              استكشف المنتجات
              <ArrowLeft aria-hidden="true" size={18} strokeWidth={2.2} />
            </Link>
          </div>
        </section>
      </main>
  );
}
