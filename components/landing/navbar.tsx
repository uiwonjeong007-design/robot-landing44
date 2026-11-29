"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  onOpenAccess: () => void;
}

const NAV_ITEMS = [
  { label: "Features", href: "/#features", matchPath: null },
  { label: "Showcase", href: "/#showcase", matchPath: null },
  { label: "Pricing", href: "/pricing", matchPath: "/pricing" },
] as const;

/**
 * Fixed warm beige translucent top navigation bar for VibeCoding.
 */
export function Navbar({ onOpenAccess }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d4c4a8] bg-[#f8f3e9]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-slate-950"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-slate-950 text-white shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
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

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchPath === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-[13.5px] tracking-[-0.01em] transition-colors ${
                  isActive
                    ? "font-semibold text-slate-950 underline decoration-[#ea580c] decoration-2 underline-offset-8"
                    : "font-medium text-slate-600 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary Action & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenAccess}
            className="hidden rounded-full bg-slate-950 px-4 py-2 text-[13px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-slate-800 sm:inline-flex"
          >
            Get Access
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#c9b79a] bg-[#fcf9f2] text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3.5 6.5H16.5M3.5 13.5H16.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#d4c4a8] bg-[#f8f3e9]/95 px-6 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchPath === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1.5 text-[14.5px] transition-colors ${
                    isActive
                      ? "font-semibold text-slate-950"
                      : "font-medium text-slate-700 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccess();
              }}
              className="mt-2 w-full rounded-full bg-slate-950 px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-slate-800"
            >
              Get Access
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
