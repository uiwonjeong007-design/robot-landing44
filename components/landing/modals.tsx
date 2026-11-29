"use client";

import React, { useEffect, useState } from "react";

interface AccessModalProps {
  open: boolean;
  initialPlan?: string;
  onClose: () => void;
}

/**
 * Clean Early Access request modal for Start Vibe Coding / Get Access actions.
 */
export function AccessModal({ open, initialPlan, onClose }: AccessModalProps) {
  const [email, setEmail] = useState("");
  const [intent, setIntent] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setEmail("");
    setIntent("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-xs"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md rounded-[24px] border border-[#c9b79a] bg-[#fcf9f2] p-7 shadow-[0_28px_80px_-20px_rgba(41,38,32,0.26)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#d4c4a8] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.12em] text-orange-600 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              VibeCoding 2.0
            </span>
            <h3
              id="access-modal-title"
              className="mt-2 text-[22px] font-bold tracking-[-0.025em] text-slate-950"
            >
              {submitted ? "요청이 접수되었습니다" : "Get Early Access"}
            </h3>
          </div>
          <button
            type="button"
            aria-label="닫기"
            onClick={handleResetAndClose}
            className="rounded-full border border-[#c9b79a] p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="mt-5">
            <p className="text-[14.5px] leading-[1.7] text-slate-600">
              <span className="font-medium text-slate-900">{email}</span> 주소로
              {initialPlan ? ` (${initialPlan})` : ""} 초대 안내가 준비되는 대로
              순차 발송됩니다.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 w-full rounded-full bg-slate-950 px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-slate-800"
            >
              확인
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <p className="text-[14px] leading-[1.65] text-slate-600">
              이메일을 남기시면 VibeCoding 에이전트 워크스페이스 액세스를
              순차적으로 안내해드립니다.
            </p>

            <div>
              <label
                htmlFor="access-email"
                className="block text-[12.5px] font-medium text-slate-700"
              >
                Work or Personal Email
              </label>
              <input
                id="access-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-1.5 w-full rounded-xl border border-[#c9b79a] bg-[#f8f3e9] px-3.5 py-2.5 text-[14px] text-slate-950 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="access-intent"
                className="block text-[12.5px] font-medium text-slate-700"
              >
                만들고 싶은 제품이나 감각 (선택)
              </label>
              <input
                id="access-intent"
                type="text"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                placeholder="예: 3D 인터랙티브 제품 랜딩페이지"
                className="mt-1.5 w-full rounded-xl border border-[#c9b79a] bg-[#f8f3e9] px-3.5 py-2.5 text-[14px] text-slate-950 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-slate-950 px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-slate-800"
            >
              Start Vibe Coding
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onProceedAccess: () => void;
}

const DEMO_STEPS = [
  {
    step: "01",
    label: "Intent Capture",
    prompt: '"여백이 살아있는 AI 제품 랜딩과 인터랙티브 3D 로봇"',
    detail: "모호한 감각과 브랜드 톤을 구조화된 UI 스펙으로 즉시 해석합니다.",
  },
  {
    step: "02",
    label: "Component Synthesis",
    prompt: "MorphingText + SplineScene + Spotlight + Card",
    detail: "TypeScript와 shadcn 규격에 맞춘 모듈형 컴포넌트를 자동 조합합니다.",
  },
  {
    step: "03",
    label: "Production Polish",
    prompt: "SSR Guard · ErrorBoundary · Strict Types Verified",
    detail: "WebGL 예외 처리와 반응형 레이아웃까지 완결된 결과물을 출력합니다.",
  },
] as const;

/**
 * Interactive workflow preview dialog for Watch the Demo CTA.
 */
export function DemoModal({ open, onClose, onProceedAccess }: DemoModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const active = DEMO_STEPS[selectedIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-[24px] border border-[#c9b79a] bg-[#fcf9f2] p-7 shadow-[0_28px_80px_-20px_rgba(41,38,32,0.26)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#d4c4a8] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.12em] text-orange-600 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              Interactive Walkthrough
            </span>
            <h3
              id="demo-modal-title"
              className="mt-2 text-[22px] font-bold tracking-[-0.025em] text-slate-950"
            >
              VibeCoding Agent Pipeline
            </h3>
          </div>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="rounded-full border border-[#c9b79a] p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2">
          {DEMO_STEPS.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                idx === selectedIdx
                  ? "border-slate-900 bg-slate-950 text-white"
                  : "border-[#c9b79a] bg-[#f4ecdd] text-slate-700 hover:border-slate-400"
              }`}
            >
              <div className="font-mono text-[10.5px] opacity-70">
                {item.step}
              </div>
              <div className="mt-0.5 text-[12.5px] font-medium">
                {item.label}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-[#c9b79a] bg-[#f4ecdd] p-5">
          <div className="font-mono text-[12px] text-orange-700">
            {active.prompt}
          </div>
          <p className="mt-3 text-[14px] leading-[1.65] text-slate-700">
            {active.detail}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#d4c4a8] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#c9b79a] bg-[#f8f3e9] px-5 py-2.5 text-[13.5px] font-medium text-slate-700 hover:bg-slate-100"
          >
            닫기
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedAccess();
            }}
            className="rounded-full bg-slate-950 px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-slate-800"
          >
            Start Vibe Coding
          </button>
        </div>
      </div>
    </div>
  );
}
