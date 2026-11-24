import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductDetails } from "@/components/product-details";
import { products } from "@/data/products";
import type { ProductRouteProps } from "@/types/app";
import { pageContainer } from "@/styles/tailwind";

export function generateStaticParams() {
  return products.map((product) => ({ productId: product.id }));
}

export async function generateMetadata({
  params,
}: ProductRouteProps): Promise<Metadata> {
  const { productId } = await params;
  const product = products.find((item) => item.id === productId);

  return {
    title: product
      ? `${product.grade} - ${product.term}`
      : "المنتج غير موجود",
  };
}

export default function ProductDetailsPage({ params }: ProductRouteProps) {
  return (
      <main className="min-h-[70vh] bg-[linear-gradient(var(--surface-sky-soft),var(--surface-card)_330px)] pb-[90px] pt-[26px]">
        <div className={pageContainer}>
          <Suspense
            fallback={
              <div className="grid min-h-[560px] place-items-center rounded-[24px] border border-border-soft bg-surface-card text-sm font-bold text-text-muted" role="status">
                جار تجهيز تفاصيل المنتج
              </div>
            }
          >
            <ProductDetails params={params} />
          </Suspense>
        </div>
      </main>
  );
}
