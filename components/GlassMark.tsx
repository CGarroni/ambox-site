export function GlassMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g strokeLinejoin="round" strokeWidth={2.4} strokeLinecap="round">
        <path d="M24 4 44 13.5 24 23 4 13.5Z" stroke="#38BDF8" />
        <path d="M4 22 24 31.5 44 22" stroke="rgba(255,255,255,.45)" />
        <path d="M4 30.5 24 40 44 30.5" stroke="rgba(255,255,255,.22)" />
      </g>
    </svg>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <GlassMark className={compact ? "h-[34px] w-[34px]" : "h-[38px] w-[38px]"} />
      <span className="flex flex-col leading-none">
        <span
          className={`display text-[18px] font-bold tracking-[0.16em] text-white ${
            compact ? "" : "sm:text-[19px]"
          }`}
        >
          AM BOX
        </span>
        <em className="mt-[5px] text-[8px] not-italic uppercase tracking-[0.3em] text-white/50">
          Vidros &amp; Esquadrias
        </em>
      </span>
    </span>
  );
}
