import type { Metadata } from "next";
import { Clock3, Mail, MessageCircle, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { contactDetails } from "@/data/contact";
import { pageContainer, sectionKicker } from "@/styles/tailwind";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "تواصل مع فريق لغتي للاستفسارات والمساعدة",
};

export default function ContactPage() {
  return (
      <main className="min-h-[70vh] bg-surface-sky-soft pb-[90px]">
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_90%_15%,color-mix(in_srgb,var(--palette-sky)_30%,transparent),transparent_25%),linear-gradient(115deg,var(--surface-sky-soft),var(--surface-card)_58%,var(--surface-yellow))]">
          <div className={`${pageContainer} grid min-h-[330px] grid-cols-[1fr_0.72fr] items-center gap-[60px] max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:gap-0`}>
            <div className="py-[50px] max-[760px]:pb-3 max-[760px]:pt-[42px] max-[760px]:text-center">
              <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-palette-teal">
                <Sparkles aria-hidden="true" size={15} />
                نحن هنا للمساعدة
              </span>
              <h1 className="mb-[10px] mt-3 text-[clamp(38px,5vw,58px)] font-black leading-[1.3] text-palette-navy">خلينا نسمع منك</h1>
              <p className="m-0 max-w-[510px] text-base leading-[1.9] text-text-muted max-[760px]:mx-auto">
                عندك سؤال عن لغتي أو المنتجات التعليمية؟ تواصل معنا وسنكون
                سعداء بمساعدتك
              </p>
            </div>
            <div className="relative grid min-h-[250px] place-items-center max-[760px]:min-h-[190px]" aria-hidden="true">
              <span className="absolute h-[220px] w-[220px] rounded-full border border-palette-teal/18" />
              <span className="absolute h-[165px] w-[165px] rounded-full border border-dashed border-palette-teal/18" />
              <span className="relative grid h-28 w-28 rotate-[-8deg] place-items-center rounded-[34px] border-[8px] border-surface-card bg-palette-teal text-token-white shadow-[0_20px_50px_color-mix(in_srgb,var(--palette-navy)_16%,transparent)]">
                <MessageCircle size={43} strokeWidth={1.7} />
              </span>
              <span className="absolute right-[24%] top-[21px] text-[35px] text-palette-orange">✦</span>
              <span className="absolute bottom-[23px] left-[22%] text-[44px] text-palette-yellow">✧</span>
            </div>
          </div>
        </section>

        <section className={`${pageContainer} grid grid-cols-[0.85fr_1.15fr] items-start gap-14 pt-[68px] max-[760px]:grid-cols-1 max-[760px]:gap-[30px] max-[760px]:pt-10`}>
          <div className="pt-2">
            <span className={sectionKicker}>قنوات التواصل</span>
            <h2 className="mb-2 mt-2 text-[30px] font-black text-palette-navy max-[430px]:text-[26px]">نحن على مقربة منك</h2>
            <p className="m-0 text-[13px] leading-[1.8] text-text-muted">
              اختر طريقة التواصل المناسبة، أو أرسل استفسارك من خلال النموذج
            </p>
            <div className="mt-[25px] grid gap-3">
              <article className="flex items-center gap-[13px] rounded-2xl border border-border-soft bg-surface-card p-[15px]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-surface-sky text-palette-teal" aria-hidden="true">
                  <Mail size={21} />
                </span>
                <div className="min-w-0">
                  <h3 className="m-0 text-[13px] font-black text-palette-navy">البريد الإلكتروني</h3>
                  <p className="my-[2px] [overflow-wrap:anywhere] text-xs font-bold text-text-strong-muted" dir="ltr">{contactDetails.email}</p>
                  <small className="text-[10px] text-text-soft">{contactDetails.note}</small>
                </div>
              </article>
              <article className="flex items-center gap-[13px] rounded-2xl border border-border-soft bg-surface-card p-[15px]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-surface-yellow text-palette-yellow-deep" aria-hidden="true">
                  <Phone size={21} />
                </span>
                <div className="min-w-0">
                  <h3 className="m-0 text-[13px] font-black text-palette-navy">الهاتف وواتساب</h3>
                  <p className="my-[2px] [overflow-wrap:anywhere] text-xs font-bold text-text-strong-muted" dir="ltr">{contactDetails.phone}</p>
                  <small className="text-[10px] text-text-soft">{contactDetails.note}</small>
                </div>
              </article>
              <article className="flex items-center gap-[13px] rounded-2xl border border-border-soft bg-surface-card p-[15px]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-surface-orange text-palette-orange" aria-hidden="true">
                  <Clock3 size={21} />
                </span>
                <div className="min-w-0">
                  <h3 className="m-0 text-[13px] font-black text-palette-navy">وقت الرد</h3>
                  <p className="my-[2px] [overflow-wrap:anywhere] text-xs font-bold text-text-strong-muted">ساعات الدعم ستحدد لاحقا</p>
                  <small className="text-[10px] text-text-soft">سيتم تحديث تفاصيل الخدمة عند اعتمادها</small>
                </div>
              </article>
            </div>
            <div className="mt-[18px] flex items-start gap-[9px] text-[11px] text-text-muted">
              <span className="text-palette-orange" aria-hidden="true">✦</span>
              <p className="m-0">بيانات التواصل وساعات الخدمة المعروضة مؤقتة للمراجعة</p>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
  );
}
