export const MINUTES_PER_DAY = 1440;
const BRAZIL_OFFSET_MINUTES = -180;

export function wrapDay(minutes: number) {
  return ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
}

export function minutesAheadOfBrazil(timezoneOffset: number) {
  return -timezoneOffset - BRAZIL_OFFSET_MINUTES;
}

export function clockAngle(minutes: number) {
  return (minutes / MINUTES_PER_DAY) * 360 + 180;
}

export function formatClock(minutes: number, locale: string) {
  return new Date(Date.UTC(2024, 0, 1, 0, wrapDay(minutes))).toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

export function describeDifference(ahead: number) {
  if (ahead === 0) return "We are in the same time zone.";
  const hours = Math.floor(Math.abs(ahead) / 60);
  const minutes = Math.abs(ahead) % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  if (minutes > 0) parts.push(`${minutes} minutes`);
  return `You are ${parts.join(" and ")} ${ahead > 0 ? "ahead of" : "behind"} me.`;
}
