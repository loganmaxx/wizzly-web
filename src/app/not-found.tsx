import Link from "next/link";
import { WizzlyLogo } from "@/components/WizzlyBrand";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 text-center text-[var(--text-primary)]">
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px]"
      />
      <div className="mb-6">
        <WizzlyLogo heightClass="h-10 sm:h-11" />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--brand-cyan)]">
        404 • Not Found
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-sm text-sm text-[var(--text-secondary)]">
        Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="wizzly-btn-primary rounded-full px-5 py-2.5 text-xs font-semibold transition"
        >
          Kembali ke Beranda
        </Link>
        <Link
          href="/tutorial"
          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
        >
          Tutorial
        </Link>
      </div>
    </main>
  );
}
