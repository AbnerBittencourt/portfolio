import { careerSpan } from "../career-span";

interface CareerSpanProps {
  from: string;
  to?: string;
}

export function CareerSpan({ from, to }: CareerSpanProps) {
  const { x1, x2, years } = careerSpan(from, to, __BUILD_MONTH__);
  return (
    <svg className="career-span" aria-hidden="true" focusable="false">
      <line className="career-line" x1="0" x2="100%" y1="8" y2="8" />
      {years.map((x) => (
        <line key={x} className="career-line" x1={`${x}%`} x2={`${x}%`} y1="4" y2="12" />
      ))}
      <line className="career-job" x1={`${x1}%`} x2={`${x2}%`} y1="8" y2="8" />
    </svg>
  );
}
