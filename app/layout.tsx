import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VibeCoding",
  description:
    "A more native way to build in the AI era. 구현은 에이전트에 맡기고, 의도와 감각만으로 프로덕션 UI를 완성하세요.",
};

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
