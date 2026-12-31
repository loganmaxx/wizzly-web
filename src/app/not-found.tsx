import Link from "next/link";
import { WizzlyLogo } from "@/components/WizzlyBrand";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 text-center text-[var(--text-primary)]">
      <div className="mb-6">
        <WizzlyLogo heightClass="h-10 sm:h-11" />
      </div>
      <h1 className="display text-[clamp(36px,5.4vw,68px)]">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-sm text-[16px] text-[var(--text-secondary)]">
        Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="wizzly-btn-primary rounded-xl px-5 py-2.5 text-[15px] font-medium transition"
        >
          Kembali ke Beranda
        </Link>
        <Link
          href="/tutorial"
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-[15px] font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
        >
          Tutorial
        </Link>
      </div>
    </main>
  );
}
