import { Sparkles } from "lucide-react";
import type { AuthPageShellProps } from "@/types/auth";

export function AuthPageShell({
  title,
  description,
  eyebrow,
  children,
}: AuthPageShellProps) {
  return (
    <main className="grid min-h-[min(760px,calc(100vh-150px))] place-items-center px-5 py-12">
      <section className="relative w-full max-w-[480px] overflow-hidden rounded-[28px] border border-border-soft bg-surface-card p-[clamp(28px,5vw,44px)] shadow-lughaty-card">
        <div className="absolute left-7 top-7 grid h-12 w-12 place-items-center rounded-2xl bg-surface-yellow text-palette-orange-deep" aria-hidden="true">
          <Sparkles size={25} />
        </div>
        <span className="inline-flex rounded-full bg-surface-sky px-3 py-[5px] text-xs font-extrabold text-palette-teal">{eyebrow}</span>
        <h1 className="mb-[5px] mt-[18px] text-[clamp(25px,5vw,32px)] font-black leading-[1.5] text-palette-navy">{title}</h1>
        <p className="mb-[26px] mt-0 text-sm text-text-muted">{description}</p>
        {children}
      </section>
    </main>
  );
}
