import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kawei-pose.lwjiusan.chatgpt.site"),
  title: "咔位｜站对位置，轻松出片",
  description: "按旅行场景查找拍照姿势，同时教被拍者摆姿势、教拍摄者构图。",
  openGraph: {
    title: "咔位｜找对姿势，到哪都能出片",
    description: "按旅行场景查姿势，照着旅行博主成片轻松拍。",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "咔位旅行姿势指南" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "咔位｜找对姿势，到哪都能出片",
    description: "按旅行场景查姿势，照着旅行博主成片轻松拍。",
    images: ["/og.jpg"],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "咔位", statusBarStyle: "default" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4f0e9" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
