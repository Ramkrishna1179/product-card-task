import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeoSOFT Product Cards | TNM Details Assessment",
  description: "Product card showcase with dark mode, responsive design, and accessibility features",
  keywords: "nextjs, tailwind, product cards, dark mode, responsive design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}