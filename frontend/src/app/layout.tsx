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
            <div className="flex flex-col gap-6 pb-10 pt-6 lg:pt-8">
              <Shell>{children}</Shell>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
