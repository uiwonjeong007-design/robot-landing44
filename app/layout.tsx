import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { createSiteMetadata } from "@/lib/site-metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = createSiteMetadata({
  title: "VibeCoding — AI 에이전트와 만드는 인터랙티브 UI",
  description:
    "자연어로 아이디어와 감각을 설명하면 AI 에이전트가 인터랙티브 UI와 프로덕션 코드를 만듭니다. VibeCoding으로 Next.js, Tailwind CSS, 3D 경험을 완성해 보세요.",
  path: "/",
  image: "/og-vibecoding.png",
  imageAlt: "VibeCoding — 생각의 감각을 프로덕션 UI로",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#f8f3e9] text-slate-950 selection:bg-orange-100 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
