/** Minimal transparent robot mark shared by the site header and footer. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 5v5"
        stroke="#9A4B20"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="4" r="2.5" fill="#EA580C" />
      <rect
        x="7"
        y="12"
        width="26"
        height="21"
        rx="7"
        stroke="#392D23"
        strokeWidth="2.5"
      />
      <path
        d="M7 19H4m32 0h-3"
        stroke="#9A4B20"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="15" cy="21" r="2" fill="#EA580C" />
      <circle cx="25" cy="21" r="2" fill="#EA580C" />
      <path
        d="M15.5 27h9"
        stroke="#392D23"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
