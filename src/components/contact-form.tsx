import { Send } from "lucide-react";
import { buttonPrimary } from "@/styles/tailwind";

export function ContactForm() {
  return (
    <form className="grid gap-[17px] rounded-[23px] border border-border-soft bg-surface-card p-7 shadow-[0_18px_48px_color-mix(in_srgb,var(--palette-navy)_7%,transparent)] max-[430px]:gap-[14px] max-[430px]:rounded-[18px] max-[430px]:p-[18px]">
      <div className="mb-[3px] flex items-center gap-[13px]">
        <span className="grid h-[46px] w-[46px] place-items-center rounded-[15px] bg-surface-yellow text-palette-orange" aria-hidden="true">
          <Send size={20} strokeWidth={2} />
        </span>
        <div>
          <h2 className="m-0 text-[21px] font-black text-palette-navy max-[430px]:text-[19px]">أرسل رسالتك</h2>
          <p className="mb-0 mt-[3px] text-[11px] text-text-muted max-[430px]:text-[10px]">اكتب استفسارك وسنعمل على تفعيل استقبال الرسائل قريبا</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-[13px] max-[430px]:grid-cols-1 max-[430px]:gap-[14px]">
        <label className="grid gap-[6px] text-xs font-extrabold text-palette-navy">
          <span>الاسم</span>
          <input className="w-full rounded-[11px] border border-border-soft bg-surface-sky-soft px-3 py-[11px] text-xs font-medium text-app-text outline-none transition-[border-color,box-shadow] duration-[160ms] ease-[ease] placeholder:text-text-soft focus:border-palette-teal focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--palette-teal)_15%,transparent)]" autoComplete="name" name="name" placeholder="اكتب اسمك" />
        </label>
        <label className="grid gap-[6px] text-xs font-extrabold text-palette-navy">
          <span>البريد الإلكتروني</span>
          <input
            className="w-full rounded-[11px] border border-border-soft bg-surface-sky-soft px-3 py-[11px] text-xs font-medium text-app-text outline-none transition-[border-color,box-shadow] duration-[160ms] ease-[ease] placeholder:text-text-soft focus:border-palette-teal focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--palette-teal)_15%,transparent)]"
            autoComplete="email"
            name="email"
            placeholder="name@example.com"
            type="email"
          />
        </label>
      </div>
      <label className="grid gap-[6px] text-xs font-extrabold text-palette-navy">
        <span>موضوع الرسالة</span>
        <input className="w-full rounded-[11px] border border-border-soft bg-surface-sky-soft px-3 py-[11px] text-xs font-medium text-app-text outline-none transition-[border-color,box-shadow] duration-[160ms] ease-[ease] placeholder:text-text-soft focus:border-palette-teal focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--palette-teal)_15%,transparent)]" name="subject" placeholder="كيف يمكننا مساعدتك؟" />
      </label>
      <label className="grid gap-[6px] text-xs font-extrabold text-palette-navy">
        <span>رسالتك</span>
        <textarea className="min-h-[125px] w-full resize-y rounded-[11px] border border-border-soft bg-surface-sky-soft px-3 py-[11px] text-xs font-medium text-app-text outline-none transition-[border-color,box-shadow] duration-[160ms] ease-[ease] placeholder:text-text-soft focus:border-palette-teal focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--palette-teal)_15%,transparent)]" name="message" placeholder="اكتب تفاصيل استفسارك هنا" rows={5} />
      </label>
      <button className={`${buttonPrimary} w-full cursor-not-allowed border-0 opacity-[0.62]`} disabled type="button">
        إرسال الرسالة
        <Send aria-hidden="true" size={17} />
      </button>
      <p className="-mt-2 mb-0 text-center text-[10px] text-text-soft">
        نموذج للمعاينة فقط، سيتم تفعيل إرسال الرسائل لاحقا
      </p>
    </form>
  );
}
