import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductDetails } from "@/components/product-details";
import { products } from "@/data/products";
import type { ProductRouteProps } from "@/types/app";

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
      <main className="product-detail-page">
        <div className="page-container">
          <Suspense
            fallback={
              <div className="detail-loading" role="status">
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
