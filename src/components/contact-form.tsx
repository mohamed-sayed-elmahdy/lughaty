import { Send } from "lucide-react";

export function ContactForm() {
  return (
    <form className="contact-form">
      <div className="contact-form-heading">
        <span className="contact-form-icon" aria-hidden="true">
          <Send size={20} strokeWidth={2} />
        </span>
        <div>
          <h2>أرسل رسالتك</h2>
          <p>اكتب استفسارك وسنعمل على تفعيل استقبال الرسائل قريبا</p>
        </div>
      </div>
      <div className="form-field-row">
        <label className="form-field">
          <span>الاسم</span>
          <input autoComplete="name" name="name" placeholder="اكتب اسمك" />
        </label>
        <label className="form-field">
          <span>البريد الإلكتروني</span>
          <input
            autoComplete="email"
            name="email"
            placeholder="name@example.com"
            type="email"
          />
        </label>
      </div>
      <label className="form-field">
        <span>موضوع الرسالة</span>
        <input name="subject" placeholder="كيف يمكننا مساعدتك؟" />
      </label>
      <label className="form-field">
        <span>رسالتك</span>
        <textarea name="message" placeholder="اكتب تفاصيل استفسارك هنا" rows={5} />
      </label>
      <button className="button button--primary contact-submit" disabled type="button">
        إرسال الرسالة
        <Send aria-hidden="true" size={17} />
      </button>
      <p className="form-note">
        نموذج للمعاينة فقط، سيتم تفعيل إرسال الرسائل لاحقا
      </p>
    </form>
  );
}
