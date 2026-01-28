export function calculateStreak(logs = {}) {
  let streak = 0;
  let date = new Date();

  while (true) {
    const key = date.toISOString().split("T")[0];
    if (logs[key]) {
      streak++;
      date.setDate(date.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function longestStreak(logs = {}) {
  const dates = Object.keys(logs).sort();
  let max = 0, current = 0, prev = null;

  dates.forEach(d => {
    const curr = new Date(d);
    if (prev && (curr - prev) / 86400000 === 1) {
      current++;
    } else {
      current = 1;
    }
    max = Math.max(max, current);
    prev = curr;
  });

  return max;
}
