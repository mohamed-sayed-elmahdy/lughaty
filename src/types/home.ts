export type LearningBenefitIcon = "sparkles" | "trending" | "heart";
export type LearningBenefitTone = "sky" | "yellow" | "orange";

export type LearningBenefit = {
  number: string;
  title: string;
  description: string;
  icon: LearningBenefitIcon;
  tone: LearningBenefitTone;
};
