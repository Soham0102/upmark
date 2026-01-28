export function calculateConsistency(habits, logs) {
if (habits.length === 0) return 0;
let total = habits.length * 30;
let done = 0;


habits.forEach(h => {
Object.values(logs[h.id] || {}).forEach(v => v && done++);
});


return Math.round((done / total) * 100);
}