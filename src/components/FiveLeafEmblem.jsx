/**
 * Exact 5-leaf outline emblem (1 vertical leaf at top + 2 symmetrical leaf pairs below).
 * Logo rule: icon-only, never includes text inside the emblem mark.
 */
export default function FiveLeafEmblem({ className = 'h-5 w-5', strokeWidth = 2.4 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 44"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 3 C22.8 8.2 22.8 14.5 18 19.2 C13.2 14.5 13.2 8.2 18 3 Z" />
      <path d="M15.8 29 C8.5 29 4.5 24 4.5 17.2 C11.2 17.2 15.8 21.8 15.8 29 Z" />
      <path d="M20.2 29 C27.5 29 31.5 24 31.5 17.2 C24.8 17.2 20.2 21.8 20.2 29 Z" />
      <path d="M15.8 40.5 C8.5 40.5 4.5 35.5 4.5 28.7 C11.2 28.7 15.8 33.3 15.8 40.5 Z" />
      <path d="M20.2 40.5 C27.5 40.5 31.5 35.5 31.5 28.7 C24.8 28.7 20.2 33.3 20.2 40.5 Z" />
    </svg>
  );
}
