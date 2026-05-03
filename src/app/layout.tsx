import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mughal Concrete - Leading Block Machine Manufacturers in Pakistan",
  description: "KM Mughal - Leading Block Machine Manufacturers in Pakistan. Over four decades of manufacturing excellence in concrete, cement, pipe, and paving machines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
