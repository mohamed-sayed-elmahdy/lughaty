import type { ReactNode } from "react";

export type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export type RouteGroupLayoutProps = Readonly<{
  children: ReactNode;
}>;

export type BrandLogoProps = Readonly<{
  compact?: boolean;
  inverted?: boolean;
}>;

export type ProductRouteProps = {
  params: Promise<{ productId: string }>;
};
