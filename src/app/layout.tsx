import type { Metadata, Viewport } from "next";
import { wedding } from "@/config/wedding";
import "@/styles/base.css";
import "@/styles/cover.css";
import "@/styles/chapters.css";
const { share, theme } = wedding;
export const viewport: Viewport = {
  themeColor: theme.night,
  viewportFit: "cover",
};
export const metadata: Metadata = {
  title: share.title,
  description: share.description,
  metadataBase: new URL(share.url || "http://localhost:3000"),
  openGraph: {
    title: share.title,
    description: share.description,
    images: [
      {
        url: share.image,
        width: 1200,
        height: 630,
        alt: "A wedding boat on Lake Pichola",
      },
    ],
    url: share.url || undefined,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: share.title,
    description: share.description,
    images: [share.image],
  },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={wedding.language}
      data-motion={wedding.motion}
      style={
        {
          "--night": theme.night,
          "--ivory": theme.ivory,
          "--gold": theme.gold,
          "--paper": theme.paper,
        } as React.CSSProperties
      }
    >
      <head>
        {["cormorant-garamond", "jost", "italic"].map((font) => (
          <link
            key={font}
            rel="preload"
            as="font"
            crossOrigin="anonymous"
            href={"/fonts/" + font + ".woff2"}
            type="font/woff2"
          />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
