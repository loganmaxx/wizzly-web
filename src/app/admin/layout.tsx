import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Studio",
  description: "Private admin studio for managing Wizzly milestone, supporter wall, roadmap, and bug reports.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {children}
    </div>
  );
}
