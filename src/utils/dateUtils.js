export function getDaysInMonth(year, month) {
  // month: 0 = Jan, 11 = Dec
  return new Date(year, month + 1, 0).getDate();
}

export function getCurrentMonthYear() {
  const now = new Date();
  return {
    month: now.getMonth(), // 0-11
    year: now.getFullYear()
  };
}

export function getMonthName(month) {
  return new Date(2024, month).toLocaleString("default", {
    month: "long"
  });
}
