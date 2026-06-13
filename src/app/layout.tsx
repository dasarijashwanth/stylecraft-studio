import type { Metadata } from "next";
import "./globals.css";
import AppLayout from "@/components/AppLayout";

export const metadata: Metadata = {
  title: "StyleCraft AI Studio - Premium Grooming AI Platform",
  description: "Internal AI platform for StyleCraft's marketing, customer experience, and product development teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased bg-[#0A0A0F]" suppressHydrationWarning>
      <body className="min-h-full" suppressHydrationWarning>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}

