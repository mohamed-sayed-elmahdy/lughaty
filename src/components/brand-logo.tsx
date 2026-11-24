import Link from "next/link";

export function BrandLogo() {
  return (
    <Link className="brand" href="/" aria-label="لغتي - الصفحة الرئيسية">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 52 52">
          <path
            d="M7 13.5c6.8-2.6 13-1.6 19 2.5v24c-6-4-12.2-5.1-19-2.5v-24Z"
            fill="var(--palette-teal)"
          />
          <path
            d="M45 13.5c-6.8-2.6-13-1.6-19 2.5v24c6-4 12.2-5.1 19-2.5v-24Z"
            fill="var(--palette-teal)"
            opacity=".7"
          />
          <path
            d="M11 19c4.2-1 7.8-.3 11.5 1.7M11 25c4.2-1 7.8-.3 11.5 1.7"
            fill="none"
            stroke="var(--color-white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="M41 19c-4.2-1-7.8-.3-11.5 1.7M41 25c-4.2-1-7.8-.3-11.5 1.7"
            fill="none"
            stroke="var(--color-white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="m26 4 2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.4-4.4 2.4.8-5-3.6-3.5 5-.7L26 4Z"
            fill="var(--palette-orange)"
          />
        </svg>
      </span>
      <span className="brand-word">
        لغتي
        <small>نتعلم ونلعب</small>
      </span>
    </Link>
  );
}
