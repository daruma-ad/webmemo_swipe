import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tinder Swipe Learning",
  description: "Learn Web development terms with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
