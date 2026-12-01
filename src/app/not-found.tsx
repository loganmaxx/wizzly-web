import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 text-center text-[var(--text-primary)]">
      <img
        src="/images/wizzly-icon.png"
        alt="Wizzly"
        width={56}
        height={56}
        className="mb-4 h-14 w-14 object-contain"
      />
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">
        Wizzly
      </p>
      <h1 className="mt-2 text-5xl font-semibold tracking-tight sm:text-6xl">404</h1>
      <p className="mt-3 max-w-xs text-sm text-[var(--text-secondary)]">
        Halaman yang kamu cari tidak ditemukan.
      </p>
      <Link
        href="/"
        className="wizzly-btn-primary mt-7 rounded-full px-5 py-2.5 text-xs font-semibold transition"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
