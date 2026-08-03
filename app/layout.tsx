import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Black Crown Watches | Independent Watch Guides & Reviews",
  description:
    "Independent watch reviews, collector guides, and a considered look at Watch Gang memberships.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
