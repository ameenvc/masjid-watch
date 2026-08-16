import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">404</p>
      <h1 className="mt-2 font-display text-5xl">This page is not in the archive.</h1>
      <Link href="/" className="mt-6 inline-block text-[12px] uppercase tracking-[0.16em] text-gold-ink">
        Return home
      </Link>
    </div>
  );
}
