/** Green Orchid logo mark: a line-drawn orchid flower. Colour comes from `currentColor`. */
export default function OrchidMark({ className = "h-8 w-8", strokeWidth = 1.2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden>
      {/* three sepals */}
      <ellipse cx="16" cy="8.5" rx="3" ry="6" />
      <ellipse cx="16" cy="8.5" rx="3" ry="6" transform="rotate(125 16 16)" />
      <ellipse cx="16" cy="8.5" rx="3" ry="6" transform="rotate(-125 16 16)" />
      {/* two broad petals */}
      <ellipse cx="16" cy="10" rx="4" ry="5" transform="rotate(62 16 16)" opacity=".7" />
      <ellipse cx="16" cy="10" rx="4" ry="5" transform="rotate(-62 16 16)" opacity=".7" />
      {/* lip + column */}
      <path d="M12.6 18.2c.6 3.2 2 4.6 3.4 4.6s2.8-1.4 3.4-4.6" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
