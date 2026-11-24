import Link from "next/link";

export default function NotFound() {
  return (
    <main className="root-not-found">
      <h1>الصفحة غير موجودة</h1>
      <Link href="/">العودة إلى لغتي</Link>
    </main>
  );
}
