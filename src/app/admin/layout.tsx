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
    <div className="dark min-h-screen bg-[#070D1D] text-[#F1F5FD]">
      {children}
    </div>
  );
}
