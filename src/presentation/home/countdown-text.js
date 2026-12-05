export function countdownText(days) {
  if (days === null || days === undefined || days < 0) return "";
  if (days === 0) return "本日開催";
  return `次のライブまで、あと ${days} 日`;
}
