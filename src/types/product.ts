export type ProductTone = "sky" | "yellow" | "orange" | "teal";

export type Product = {
  id: string;
  grade: string;
  gradeLabel: string;
  term: string;
  termLabel: string;
  price: number;
  gameCount: number;
  stageCount: number;
  durationDays: number;
  description: string;
  games: string[];
  tone: ProductTone;
  symbol: string;
};

export type ProductCardProps = {
  product: Product;
};

export type RiyalPriceProps = {
  amount: number;
  className?: string;
};

export type ProductDetailsProps = {
  params: Promise<{ productId: string }>;
};
