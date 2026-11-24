import type { Metadata } from "next";
import "./globals.css";
import type { RootLayoutProps } from "@/types/app";

export const metadata: Metadata = {
  title: {
    default: "لغتي | نتعلم ونلعب",
    template: "%s | لغتي",
  },
  description: "لغتي منصة تعليمية للأطفال تجمع بين التعلم واللعب من خلال ألعاب ومراحل تفاعلية",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
