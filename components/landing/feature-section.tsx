"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

const FEATURE_ITEMS = [
  {
    id: "realtime",
    title: "실시간 렌더링 피드백",
    detail:
      "의도와 감각을 설명하는 즉시 레이아웃, 타이포그래피, 여백의 균형이 실시간으로 화면에 반영됩니다.",
    runtimeNote: "Live DOM & layout reconciliation · 60fps canvas sync",
  },
  {
    id: "interaction",
    title: "복잡한 인터랙션 자동 생성",
    detail:
      "스프링 물리 모션, 포인터 반응형 스포트라이트, WebGL 3D 오케스트레이션까지 에이전트가 알아서 연결합니다.",
    runtimeNote: "Physics springs & 3D scene bindings · Auto-generated",
  },
  {
    id: "performance",
    title: "엔터프라이즈급 성능 최적화",
    detail:
      "엄격한 TypeScript 타입 안정성과 Server/Client 경계 분리, 동적 코드 분할로 프로덕션 품질을 기본 보장합니다.",
    runtimeNote: "Strict TS · SSR-safe dynamic chunks · Zero layout shift",
  },
] as const;

const CODE_LINES = [
  {
    num: "01",
    tokens: [
      {
        text: '// User Intent: "AI 시대에 맞는 근본적인 제작 경험"',
        tone: "comment",
      },
    ],
  },
  {
    num: "02",
    tokens: [
      { text: "Agent", tone: "symbol" },
      { text: ".", tone: "punct" },
      { text: "generateInterface", tone: "method" },
      { text: "({", tone: "punct" },
    ],
  },
  {
    num: "03",
    tokens: [
      { text: "  direction", tone: "key" },
      { text: ": ", tone: "punct" },
      { text: "'native AI workflow'", tone: "string" },
      { text: ",", tone: "punct" },
    ],
  },
  {
    num: "04",
    tokens: [
      { text: "  tone", tone: "key" },
      { text: ": ", tone: "punct" },
      { text: "'precise and premium'", tone: "string" },
      { text: ",", tone: "punct" },
    ],
  },
  {
    num: "05",
    tokens: [
      { text: "  output", tone: "key" },
      { text: ": ", tone: "punct" },
      { text: "'production-ready UI'", tone: "string" },
    ],
  },
  {
    num: "06",
    tokens: [{ text: "})", tone: "punct" }],
  },
] as const;

const TOKEN_CLASSES: Record<string, string> = {
  comment: "text-slate-400 italic",
  symbol: "text-slate-950 font-semibold",
  method: "text-orange-600 font-medium",
  key: "text-slate-700",
  string: "text-slate-900 bg-orange-100/70 px-1 py-0.5 rounded",
  punct: "text-slate-500",
};

/**
 * Below-the-fold product architecture section highlighting intent-driven AI development
 * alongside an interactive code studio preview.
 */
export function FeatureSection() {
  const [activeFeatureId, setActiveFeatureId] = useState<string>(
    FEATURE_ITEMS[0].id,
  );
  const [copied, setCopied] = useState(false);

  const activeFeature =
    FEATURE_ITEMS.find((item) => item.id === activeFeatureId) ??
    FEATURE_ITEMS[0];

  const handleCopy = async () => {
    const snippet = [
      '// User Intent: "AI 시대에 맞는 근본적인 제작 경험"',
      "Agent.generateInterface({",
      "  direction: 'native AI workflow',",
      "  tone: 'precise and premium',",
      "  output: 'production-ready UI'",
      "})",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="features"
      className="relative border-t border-[#d4c4a8] bg-[#f8f3e9] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline & Feature Selector */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-orange-600 uppercase">
              Intent-First Workflow
            </p>
            <h2 className="mt-3 text-[2rem] leading-[1.18] font-bold tracking-[-0.03em] text-slate-950 sm:text-[2.45rem]">
              생각의 속도, 그대로 화면에 구현되다.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-slate-600">
              복잡한 문법을 일일이 조합하는 대신 원하는 의도와 느낌을 말하세요.
              AI 에이전트가 설계와 스타일링, 상태 제어까지 까다로운 개발 과정을
              대신 완수합니다.
            </p>

            {/* Three Core Capabilities */}
            <ul className="mt-9 space-y-3.5" aria-label="핵심 기능">
              {FEATURE_ITEMS.map((item) => {
                const isActive = item.id === activeFeatureId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveFeatureId(item.id)}
                      onMouseEnter={() => setActiveFeatureId(item.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 ${
                        isActive
                          ? "border-[#9c8767] bg-[#fcf9f2] shadow-[0_10px_26px_-14px_rgba(41,38,32,0.2)] ring-1 ring-[#9c8767]/20"
                          : "border-[#d4c4a8] bg-[#f5efe2] hover:border-[#b5a080] hover:bg-[#fcf9f2]/75"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isActive
                                ? "border-orange-500 bg-orange-50 text-orange-600"
                                : "border-orange-300 bg-orange-50/75 text-orange-600"
                            }`}
                          >
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            >
                              <path
                                d="M3.5 8.5L6.5 11.5L12.5 5"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span className="text-[15.5px] font-semibold tracking-[-0.015em] text-slate-950">
                            {item.title}
                          </span>
                        </div>
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                            isActive
                              ? "bg-orange-500 opacity-100"
                              : "bg-slate-400 opacity-0"
                          }`}
                        />
                      </div>
                      <p className="mt-2.5 border-t border-[#e5dac6] pt-2.5 pl-9 text-[13.5px] leading-[1.6] text-slate-600">
                        {item.detail}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: Interactive Code Editor Visual (#showcase) */}
          <div id="showcase" className="scroll-mt-24 lg:col-span-7">
            <Card className="relative overflow-hidden rounded-[24px] border border-[#c9b79a] bg-[#ede3d2] p-2.5 shadow-[0_28px_80px_-28px_rgba(41,38,32,0.18)]">
              <Spotlight size={280} fill="rgba(188, 137, 84, 0.18)" />

              <div className="relative z-10 overflow-hidden rounded-[18px] border border-[#c9b79a] bg-[#fcf9f2]">
                {/* Editor Top Chrome */}
                <div className="flex items-center justify-between border-b border-[#d4c4a8] bg-[#f4ecdd] px-5 py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    </div>
                    <span className="border-l border-[#d4c4a8] pl-4 font-mono text-[12px] font-medium text-slate-700">
                      intent.agent.ts
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="hidden items-center gap-1.5 rounded-full border border-[#cfa87b] bg-orange-50 px-2.5 py-0.5 text-[11px] font-medium text-orange-700 sm:inline-flex">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      Agent Ready
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="rounded-md border border-[#c9b79a] bg-[#fcf9f2] px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* Code Canvas */}
                <div className="overflow-x-auto px-5 py-7 sm:px-7 sm:py-9">
                  <pre className="font-mono text-[13.5px] leading-[1.85] sm:text-[14.5px]">
                    <code>
                      {CODE_LINES.map((line) => (
                        <div key={line.num} className="flex items-baseline gap-5">
                          <span className="w-8 shrink-0 border-r border-[#e2d4bd] pr-3 text-right text-[12px] text-slate-400 select-none">
                            {line.num}
                          </span>
                          <span className="whitespace-pre">
                            {line.tokens.map((token, idx) => (
                              <span
                                key={idx}
                                className={TOKEN_CLASSES[token.tone]}
                              >
                                {token.text}
                              </span>
                            ))}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>

                {/* Synced Output Status Strip */}
                <div className="flex flex-col justify-between gap-2 border-t border-[#d4c4a8] bg-[#f4ecdd] px-5 py-3.5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2 text-[12px] text-slate-600">
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                    <span className="font-medium text-slate-950">
                      {activeFeature.title}
                    </span>
                  </div>
                  <span className="font-mono text-[11.5px] text-slate-600">
                    {activeFeature.runtimeNote}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
