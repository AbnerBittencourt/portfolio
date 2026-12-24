const CAREER_START = "2021-01";

function monthNumber(month: string) {
  const [year = 0, monthOfYear = 1] = month.split("-").map(Number);
  return year * 12 + monthOfYear - 1;
}

export function careerSpan(from: string, to: string | undefined, now: string) {
  const start = monthNumber(CAREER_START);
  const total = monthNumber(now) + 1 - start;
  const percent = (month: number) => Math.round(((month - start) / total) * 1000) / 10;
  const x1 = percent(monthNumber(from));
  const x2 = percent(monthNumber(to ?? now) + 1);
  const years: number[] = [];
  for (let month = start; month < start + total; month += 12) years.push(percent(month));
  return { x1, x2, years };
}
