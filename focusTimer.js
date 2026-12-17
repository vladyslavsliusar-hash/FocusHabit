export function startFocusTimer(minutes = 25) {
  return { durationSeconds: minutes * 60, isRunning: true };
}

export function saveTimerState(state) {
  return JSON.stringify(state);
}

export function getRemainingSeconds(endTimestamp) {
  return Math.max(0, Math.floor((endTimestamp - Date.now()) / 1000));
}
