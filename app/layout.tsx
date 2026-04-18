import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Arena — Van idee naar investeerder",
  description:
    "The Arena begeleidt startende ondernemers van ruw idee naar een sterke investeerderspitch en verbindt hen live met scouts wereldwijd.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
