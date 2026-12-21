const DAY_MS = 24 * 60 * 60 * 1000;

function toUtc(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

const fromUtc = (time: number) => new Date(time).toISOString().slice(0, 10);

export function weekOfIso(iso: string) {
  const time = toUtc(iso);
  const index = (new Date(time).getUTCDay() + 1) % 7;
  return fromUtc(time + (index === 6 ? 1 : -index) * DAY_MS);
}

export const shiftIso = (iso: string, days: number) =>
  fromUtc(toUtc(iso) + days * DAY_MS);
