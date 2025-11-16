import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SidebarNav } from "@/components/sidebar-nav";
import { Providers } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Legal Student Copilot",
  description:
    "Pedagogical copilot for law students with Tutor, Examiner, and Supervisor workflows.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="mx-auto flex max-w-7xl gap-6 px-6 py-6">
              <SidebarNav />
              <main className="flex-1 rounded-2xl bg-white p-6 shadow-sm">
                {children}
              </main>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
