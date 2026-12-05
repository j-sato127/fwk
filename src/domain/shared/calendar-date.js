const YEAR = /^(\d{4})$/;
const MONTH = /^(\d{4})-(\d{2})$/;
const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;

function pad(value) {
  return String(value).padStart(2, "0");
}

export function calendarDate(value) {
  const day = DAY.exec(value);
  const month = MONTH.exec(value);
  const yearOnly = YEAR.exec(value);
  const match = day ?? month ?? yearOnly;
  if (!match) {
    throw new Error(`日付の形式が違います: ${value}`);
  }

  const year = Number(match[1]);
  const monthNumber = match[2] ? Number(match[2]) : null;
  const dayNumber = day ? Number(day[3]) : null;
  if (monthNumber !== null && (monthNumber < 1 || monthNumber > 12)) {
    throw new Error(`月が違います: ${value}`);
  }
  if (dayNumber !== null && (dayNumber < 1 || dayNumber > 31)) {
    throw new Error(`日が違います: ${value}`);
  }

  const label =
    dayNumber !== null
      ? `${year}.${pad(monthNumber)}.${pad(dayNumber)}`
      : monthNumber !== null
        ? `${year}.${pad(monthNumber)}`
        : String(year);

  return Object.freeze({
    value,
    year,
    month: monthNumber,
    day: dayNumber,
    label,
    yearMonth: monthNumber === null ? String(year) : `${year}.${pad(monthNumber)}`,
  });
}

export function weekdayIndex(date) {
  if (date.day === null) {
    throw new Error("曜日は日まで決まった日付だけ分かります");
  }
  return new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();
}

export const WEEKDAY_EN = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
export const WEEKDAY_JA = ["日", "月", "火", "水", "木", "金", "土"];

export function daysBetween(from, to) {
  if (from.day === null || to.day === null) {
    throw new Error("日数は日まで決まった日付だけ比べられます");
  }
  const start = Date.parse(`${from.value}T00:00:00Z`);
  const end = Date.parse(`${to.value}T00:00:00Z`);
  return Math.round((end - start) / 86_400_000);
}

export function isBefore(date, reference) {
  if (date.year !== reference.year) return date.year < reference.year;
  if (date.month === null || reference.month === null) return false;
  if (date.month !== reference.month) return date.month < reference.month;
  if (date.day === null || reference.day === null) return false;
  return date.day < reference.day;
}
