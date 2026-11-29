"use client";

import React, {
  Component,
  Suspense,
  useSyncExternalStore,
  type ErrorInfo,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

interface SplineSceneProps {
  scene: string;
  className?: string;
  fallback?: ReactNode;
  loadingFallback?: ReactNode;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.warn("Spline scene failed to render:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }

  return cachedWebGLSupport;
}

const emptySubscribe = () => () => {};

function DefaultLoadingFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-3">
        <span className="h-7 w-7 animate-spin rounded-full border-2 border-slate-300/60 border-t-orange-500" />
        <span className="text-[11px] font-medium tracking-[0.14em] text-slate-400 uppercase">
          Loading 3D Core
        </span>
      </div>
    </div>
  );
}

function DefaultErrorFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center p-8 text-center",
        className,
      )}
    >
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-slate-200/80 bg-[#f8f3e9]/80 shadow-sm">
        <div className="h-16 w-16 rounded-full border border-orange-200/80 bg-orange-50/60" />
        <div className="absolute h-3 w-3 rounded-full bg-orange-500/80" />
      </div>
      <p className="mt-5 text-sm font-medium text-slate-700">
        Interactive 3D Preview
      </p>
      <p className="mt-1 max-w-[240px] text-xs leading-relaxed text-slate-500">
        WebGL 가속이 제한된 환경으로 정적 프리뷰 모드로 표시됩니다.
      </p>
    </div>
  );
}

/**
 * Client-only Spline 3D scene wrapper with SSR guard, WebGL detection, and ErrorBoundary fallback.
 */
export function SplineScene({
  scene,
  className,
  fallback,
  loadingFallback,
}: SplineSceneProps) {
  const webglSupported = useSyncExternalStore(
    emptySubscribe,
    checkWebGLSupport,
    () => null,
  );

  const errorView = fallback ?? <DefaultErrorFallback className={className} />;
  const loadingView = loadingFallback ?? (
    <DefaultLoadingFallback className={className} />
  );

  if (webglSupported === null) {
    return loadingView;
  }

  if (!webglSupported) {
    return errorView;
  }

  return (
    <SplineErrorBoundary fallback={errorView}>
      <Suspense fallback={loadingView}>
        <Spline
          scene={scene}
          className={className}
          htmlContentMode="sandbox"
        />
      </Suspense>
    </SplineErrorBoundary>
  );
}
