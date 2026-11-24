export const pageContainer =
  "mx-auto w-[calc(100%-48px)] max-w-[1180px] max-[1000px]:w-[calc(100%-40px)] max-[1000px]:max-w-[820px] max-[760px]:w-[calc(100%-36px)] max-[760px]:max-w-[580px] max-[430px]:w-[calc(100%-28px)]";

export const buttonBase =
  "inline-flex min-h-[50px] items-center justify-center gap-[18px] rounded-[15px] border border-transparent px-6 text-sm font-extrabold transition-[transform,box-shadow,background] duration-[160ms] ease-[ease] hover:-translate-y-0.5";

export const buttonPrimary =
  `${buttonBase} bg-palette-navy text-token-white shadow-[0_12px_24px_color-mix(in_srgb,var(--palette-navy)_16%,transparent)] hover:bg-palette-navy-hover hover:shadow-[0_15px_26px_color-mix(in_srgb,var(--palette-navy)_19%,transparent)]`;

export const buttonHeader =
  `${buttonBase} min-h-11 whitespace-nowrap rounded-[13px] bg-palette-navy text-surface-card hover:bg-palette-navy-hover hover:shadow-[0_15px_26px_color-mix(in_srgb,var(--palette-navy)_19%,transparent)] max-[760px]:min-h-10 max-[760px]:gap-[7px] max-[760px]:px-3 max-[760px]:text-[11px] max-[280px]:min-h-9 max-[280px]:gap-1 max-[280px]:px-2 max-[280px]:text-[10px]`;

export const buttonOutline =
  `${buttonBase} min-h-[45px] border-app-border bg-surface-card px-6 text-[13px] text-palette-navy hover:border-palette-sky hover:shadow-[0_8px_20px_color-mix(in_srgb,var(--palette-navy)_7%,transparent)]`;

export const buttonLight =
  `${buttonBase} relative z-[1] shrink-0 bg-palette-yellow text-palette-navy hover:bg-palette-yellow-hover`;

export const sectionKicker =
  "inline-flex items-center gap-[9px] text-[13px] font-extrabold text-palette-teal";

export const textLink =
  "inline-flex items-center gap-[9px] text-sm font-extrabold text-palette-navy";

export const surfaceCard =
  "border border-border-soft rounded-[20px] bg-surface-card shadow-[0_8px_26px_color-mix(in_srgb,var(--palette-navy)_5%,transparent)] transition-[transform,box-shadow,border-color] duration-[180ms] hover:-translate-y-[5px] hover:border-palette-teal/35 hover:shadow-lughaty-card";
