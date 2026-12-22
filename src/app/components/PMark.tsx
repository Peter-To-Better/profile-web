/** The P's bowl narrows into a forward arrow; the full stop is the brand's one spot of orange. */
export const P_OUTER =
  "M14 8H52C58 8 62 10 66 14L86 32C89.5 35 89.5 39 86 42L66 60C62 64 58 66 52 66H34V92H14Z";
export const P_COUNTER =
  "M34 26V48H50C52 48 53 47.5 54.5 46L63 38.5C64 37.5 64 36.5 63 35.5L54.5 28C53 26.5 52 26 50 26Z";
export const P_DOT = "M71 83A9 9 0 1 1 53 83A9 9 0 1 1 71 83Z";

export default function PMark({ className }: { className?: string }) {
  return (
    <svg viewBox="8 4 84 92" className={className} aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={`${P_OUTER} ${P_COUNTER}`} />
      <path fill="var(--color-amber)" d={P_DOT} />
    </svg>
  );
}
