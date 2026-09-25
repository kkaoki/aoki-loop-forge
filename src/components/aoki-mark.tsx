export function AokiMark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block size-8 ${className}`} aria-hidden="true">
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
      <span className="absolute left-1/2 top-[7px] h-px w-6 -translate-x-1/2 bg-current" />
      <span className="absolute left-1/2 top-[15px] h-px w-7 -translate-x-1/2 bg-current" />
      <span className="absolute bottom-0 left-[7px] h-4 w-px origin-bottom -rotate-45 bg-current" />
      <span className="absolute bottom-0 right-[7px] h-4 w-px origin-bottom rotate-45 bg-current" />
    </span>
  );
}
