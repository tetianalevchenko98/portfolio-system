// Іконки дизайн-системи: вбудовані SVG, колір беруть у тексту через currentColor.
type IconProps = { className?: string };

const stroke = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function IconDownload({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg {...stroke} viewBox="0 0 16 16" className={className}>
      <path d="M8 2.5V10.5M11.5 7L8 10.5L4.5 7M3 13.5H13" />
    </svg>
  );
}

export function IconChevronDown({ className = "size-3 shrink-0" }: IconProps) {
  return (
    <svg {...stroke} viewBox="0 0 12 12" className={className}>
      <path d="M2.5 4.5L6 8L9.5 4.5" />
    </svg>
  );
}

export function IconMenu({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg {...stroke} viewBox="0 0 16 16" className={className}>
      <path d="M2.5 4H13.5M2.5 8H13.5M2.5 12H13.5" />
    </svg>
  );
}

export function IconClose({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg {...stroke} viewBox="0 0 16 16" className={className}>
      <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" />
    </svg>
  );
}
