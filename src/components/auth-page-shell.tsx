import { Sparkles } from "lucide-react";
import type { AuthPageShellProps } from "@/types/auth";

export function AuthPageShell({
  title,
  description,
  eyebrow,
  children,
}: AuthPageShellProps) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-card-decoration" aria-hidden="true">
          <Sparkles size={25} />
        </div>
        <span className="auth-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="auth-description">{description}</p>
        {children}
      </section>
    </main>
  );
}
