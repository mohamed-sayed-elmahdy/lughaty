import type { Metadata } from "next";
import { Clock3, Mail, MessageCircle, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { contactDetails } from "@/data/contact";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "تواصل مع فريق لغتي للاستفسارات والمساعدة",
};

export default function ContactPage() {
  return (
      <main className="contact-page">
        <section className="contact-hero">
          <div className="page-container contact-hero-inner">
            <div className="contact-hero-copy">
              <span className="contact-eyebrow">
                <Sparkles aria-hidden="true" size={15} />
                نحن هنا للمساعدة
              </span>
              <h1>خلينا نسمع منك</h1>
              <p>
                عندك سؤال عن لغتي أو المنتجات التعليمية؟ تواصل معنا وسنكون
                سعداء بمساعدتك
              </p>
            </div>
            <div className="contact-hero-art" aria-hidden="true">
              <span className="contact-art-circle contact-art-circle--one" />
              <span className="contact-art-circle contact-art-circle--two" />
              <span className="contact-art-card">
                <MessageCircle size={43} strokeWidth={1.7} />
              </span>
              <span className="contact-art-spark contact-art-spark--one">✦</span>
              <span className="contact-art-spark contact-art-spark--two">✧</span>
            </div>
          </div>
        </section>

        <section className="contact-content page-container">
          <div className="contact-information">
            <span className="section-kicker">قنوات التواصل</span>
            <h2>نحن على مقربة منك</h2>
            <p className="contact-intro">
              اختر طريقة التواصل المناسبة، أو أرسل استفسارك من خلال النموذج
            </p>
            <div className="contact-methods">
              <article className="contact-method">
                <span className="contact-method-icon contact-method-icon--sky" aria-hidden="true">
                  <Mail size={21} />
                </span>
                <div>
                  <h3>البريد الإلكتروني</h3>
                  <p dir="ltr">{contactDetails.email}</p>
                  <small>{contactDetails.note}</small>
                </div>
              </article>
              <article className="contact-method">
                <span className="contact-method-icon contact-method-icon--yellow" aria-hidden="true">
                  <Phone size={21} />
                </span>
                <div>
                  <h3>الهاتف وواتساب</h3>
                  <p dir="ltr">{contactDetails.phone}</p>
                  <small>{contactDetails.note}</small>
                </div>
              </article>
              <article className="contact-method contact-method--hours">
                <span className="contact-method-icon contact-method-icon--orange" aria-hidden="true">
                  <Clock3 size={21} />
                </span>
                <div>
                  <h3>وقت الرد</h3>
                  <p>ساعات الدعم ستحدد لاحقا</p>
                  <small>سيتم تحديث تفاصيل الخدمة عند اعتمادها</small>
                </div>
              </article>
            </div>
            <div className="contact-trust-note">
              <span aria-hidden="true">✦</span>
              <p>بيانات التواصل وساعات الخدمة المعروضة مؤقتة للمراجعة</p>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
  );
}
