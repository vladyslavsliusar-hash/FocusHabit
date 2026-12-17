export function startFocusTimer(minutes = 25) {
  return { durationSeconds: minutes * 60, isRunning: true };
}
