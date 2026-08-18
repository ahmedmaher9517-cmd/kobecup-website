type IconProps = { className?: string };

export function IconRoast({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M8 20c0-4 4-6 4-10 2 3 6 5 6 10H8Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M10 8c.5-2 2-4 4-5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconTruck({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M3 7h11v9H3V7Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 10h4l3 3v3h-7v-6Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="18" r="1.6" fill="currentColor" />
      <circle cx="17" cy="18" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function IconBasket({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4.5 8h15l-1.2 11.2H5.7L4.5 8Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 8V6.2A4 4 0 0 1 12 2.2 4 4 0 0 1 16 6.2V8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconWallet({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="6" width="18" height="13" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 9h18" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16.5" cy="14.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function IconReturn({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M7 7H3v4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 11A8.5 8.5 0 1 0 5 6.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
