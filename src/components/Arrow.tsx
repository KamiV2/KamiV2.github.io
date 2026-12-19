/** Small line arrow: diagonal (↗, leaves the page) or right (→). */
export default function Arrow({ diagonal = false, className }: { diagonal?: boolean; className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d={diagonal ? "M3 9 9 3M4.5 3H9v4.5" : "M1.5 6h9M7 2.5 10.5 6 7 9.5"}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
