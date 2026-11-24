import type { ReactNode } from "react";

export type AuthPageShellProps = Readonly<{
  title: string;
  description: string;
  eyebrow: string;
  children: ReactNode;
}>;
