import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "V3NOM.DEV — Independent Digital Studio",
  description:
    "V3NOM.DEV is an independent digital studio building modern websites, web applications, and intelligent digital experiences.",
  applicationName: "V3NOM.DEV",
  openGraph: {
    title: "V3NOM.DEV — Independent Digital Studio",
    description: "We build digital things that matter.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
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
