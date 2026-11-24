import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "grade-1-term-1",
    grade: "الصف الأول الابتدائي",
    gradeLabel: "الصف الأول",
    term: "الفصل الدراسي الأول",
    termLabel: "الفصل الأول",
    price: 129,
    gameCount: 3,
    stageCount: 18,
    durationDays: 90,
    description:
      "بداية لطيفة مع الحروف والكلمات والأعداد من خلال ألعاب قصيرة ومراحل متدرجة",
    games: ["رحلة الحروف", "كلمات وصور", "عالم الأعداد"],
    tone: "sky",
    symbol: "أ",
  },
  {
    id: "grade-1-term-2",
    grade: "الصف الأول الابتدائي",
    gradeLabel: "الصف الأول",
    term: "الفصل الدراسي الثاني",
    termLabel: "الفصل الثاني",
    price: 129,
    gameCount: 3,
    stageCount: 18,
    durationDays: 90,
    description:
      "أنشطة مقترحة تساعد الطفل على بناء الكلمات والتعرف على الجمل والعمليات الحسابية الأولى",
    games: ["مغامرة الكلمات", "كون جملة", "متعة الجمع والطرح"],
    tone: "yellow",
    symbol: "ب",
  },
  {
    id: "grade-2-term-1",
    grade: "الصف الثاني الابتدائي",
    gradeLabel: "الصف الثاني",
    term: "الفصل الدراسي الأول",
    termLabel: "الفصل الأول",
    price: 149,
    gameCount: 4,
    stageCount: 24,
    durationDays: 90,
    description:
      "تحديات تعليمية مقترحة للقراءة والمفردات والعمليات الحسابية المناسبة للصف الثاني",
    games: ["قارئ صغير", "كنز الكلمات", "أبطال الجمع", "مغامرة الطرح"],
    tone: "orange",
    symbol: "ج",
  },
  {
    id: "grade-2-term-2",
    grade: "الصف الثاني الابتدائي",
    gradeLabel: "الصف الثاني",
    term: "الفصل الدراسي الثاني",
    termLabel: "الفصل الثاني",
    price: 149,
    gameCount: 4,
    stageCount: 24,
    durationDays: 90,
    description:
      "رحلة تفاعلية مقترحة لتنمية التعبير والتعرف على القياس والأشكال والعمليات الحسابية",
    games: ["حكاية وكلمة", "أشكال حولنا", "مغامرة القياس", "حساب بذكاء"],
    tone: "teal",
    symbol: "د",
  },
];

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId);
}
