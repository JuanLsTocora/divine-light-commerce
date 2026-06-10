export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`ornament-divider ${className}`}>
      <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden>
        <path d="M18 2 L22 10 L18 18 L14 10 Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <circle cx="6" cy="10" r="2" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="30" cy="10" r="2" stroke="currentColor" strokeWidth="1" fill="none" />
        <path d="M9 10 L13 10 M23 10 L27 10" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
