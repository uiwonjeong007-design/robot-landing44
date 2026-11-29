"use client";

import React from "react";
import Link from "next/link";

interface FooterProps {
  onOpenAccess: () => void;
}

/**
 * Minimalist warm beige architectural footer for VibeCoding with site summary,
 * navigation links, company contact details, and copyright notice.
 */
export function Footer({ onOpenAccess }: FooterProps) {
  return (
    <footer className="border-t border-[#d4c4a8] bg-[#f8f3e9]">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Left: Brand & Site Description */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-slate-950"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-slate-950 text-white">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 5.5L9.5 14.5L12.5 8.5L15.5 5.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="15.5" cy="5.5" r="1.5" fill="#60A5FA" />
                </svg>
              </span>
              <span>VibeCoding</span>
            </Link>

            <p className="mt-4 text-[15px] font-medium tracking-[-0.015em] text-slate-900">
              Elevate your development experience
            </p>
            <p className="mt-2 max-w-sm text-[13.5px] leading-[1.7] text-slate-500">
              문법 대신 의도와 감각으로 제품을 완성하는 AI 시대의 네이티브 개발
              경험을 제안합니다.
            </p>
          </div>

          {/* Center: Product Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] text-slate-950 uppercase">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-600">
              <li>
                <Link
                  href="/#features"
                  className="transition-colors hover:text-slate-950"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#showcase"
                  className="transition-colors hover:text-slate-950"
                >
                  Showcase
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="transition-colors hover:text-slate-950"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAccess}
                  className="font-medium text-slate-900 transition-colors hover:text-blue-600"
                >
                  Get Access
                </button>
              </li>
            </ul>
          </div>

          {/* Right: Fictional Studio Identity, Address & Phone */}
          <div className="md:col-span-4">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] text-slate-950 uppercase">
              Contact
            </h2>
            <dl className="mt-4 space-y-2.5 text-[13.5px] leading-[1.6] text-slate-600">
              <div className="flex gap-3">
                <dt className="w-14 shrink-0 text-slate-400">회사명</dt>
                <dd className="text-slate-700">
                  (주)바이브코딩 · 대표 김서진
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-14 shrink-0 text-slate-400">주소</dt>
                <dd className="text-slate-700">
                  서울특별시 강남구 테헤란로 412, 14층 (대치동)
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-14 shrink-0 text-slate-400">전화</dt>
                <dd>
                  <a
                    href="tel:02-6480-2040"
                    className="text-slate-700 transition-colors hover:text-slate-950"
                  >
                    02-6480-2040
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-14 shrink-0 text-slate-400">문의</dt>
                <dd>
                  <a
                    href="mailto:hello@vibecoding.dev"
                    className="text-slate-700 transition-colors hover:text-blue-600"
                  >
                    hello@vibecoding.dev
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#d4c4a8] pt-7 text-[12.5px] text-slate-500 sm:flex-row sm:items-center">
          <p>Copyright © 2026 VibeCoding Inc. All rights reserved.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-slate-950"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
