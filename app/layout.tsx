import type { Metadata } from "next";
import "./globals.css";

const title = "ニョキニョキカンパニー｜あったらいいな、をニョキっとかたちに。";
const description = "ちいさな会社が、ちいさく便利なアプリをひとつずつ育てています。YouTubeやLINEスタンプも。ニョキニョキカンパニーの公式サイトです。";
const siteUrl = "https://nyokinyokicompany.github.io/company-site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: { icon: `${siteUrl}/sprout.svg` },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
