import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[65vh] place-items-center px-6 py-12 text-center">
      <div>
        <h1 className="mb-3 text-[clamp(28px,5vw,40px)] font-black text-palette-navy">الصفحة غير موجودة</h1>
        <Link className="font-extrabold text-palette-teal" href="/">العودة إلى لغتي</Link>
      </div>
    </main>
  );
}
