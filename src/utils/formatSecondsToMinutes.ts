export default function formatSecondsToMinutes(secondsRemaining: number): string {
  const minutes = String(Math.floor(secondsRemaining / 60)).padStart(2, "0");
  const secondsMod = String(Math.floor(secondsRemaining % 60)).padStart(2, "0");
  return `${minutes}:${secondsMod}`;
}
