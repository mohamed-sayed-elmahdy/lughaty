import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { RouteGroupLayoutProps } from "@/types/app";

export default function PublicLayout({ children }: RouteGroupLayoutProps) {
  return (
    <div className="public-layout">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
