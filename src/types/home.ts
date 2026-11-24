export type LearningBenefitIcon = "sparkles" | "trending" | "heart";
export type LearningBenefitTone =
  | "benefit-card--sky"
  | "benefit-card--yellow"
  | "benefit-card--orange";

export type LearningBenefit = {
  number: string;
  title: string;
  description: string;
  icon: LearningBenefitIcon;
  tone: LearningBenefitTone;
};
