export const afStroke = "M3 32 16 5l13 27M22 5h19M29 18h6";

export default function Monogram({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={(size * 36) / 44}
      viewBox="0 0 44 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={afStroke}
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.5" cy="24" r="2.1" fill="var(--lime)" />
    </svg>
  );
}
