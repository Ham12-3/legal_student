import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/theme-provider";
import { Shell } from "@/components/app-shell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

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
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} ${plusJakarta.className}`}>
        <Providers>
          <div className="min-h-screen bg-app-gradient text-slate-900 dark:text-slate-50">
            <Shell>{children}</Shell>
          </div>
        </Providers>
      </body>
    </html>
  );
}
