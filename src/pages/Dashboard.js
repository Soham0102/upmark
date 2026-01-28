import { useHabits } from "../context/HabitContext";
import { calculateStreak } from "../utils/streakUtils";

export default function Dashboard() {
  const { habits, logs } = useHabits();
  const todayKey = new Date().toISOString().split("T")[0];

  let todayDone = 0;
  let bestHabit = "";
  let bestStreak = 0;
  let totalDone = 0;
  let totalPossible = habits.length * 30;

  habits.forEach((h) => {
    if (logs[h.id]?.[todayKey]) todayDone++;
    const streak = calculateStreak(logs[h.id]);
    if (streak > bestStreak) {
      bestStreak = streak;
      bestHabit = h.name;
    }
    Object.values(logs[h.id] || {}).forEach((v) => v && totalDone++);
  });

  const consistency =
    totalPossible === 0 ? 0 : Math.round((totalDone / totalPossible) * 100);
  const todayPercentage =
    habits.length === 0 ? 0 : Math.round((todayDone / habits.length) * 100);

  const stats = [
    {
      icon: "🔥",
      label: "Best Streak",
      value: bestStreak,
      unit: "days",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: "📅",
      label: "Today's Progress",
      value: todayDone,
      total: habits.length,
      percentage: todayPercentage,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: "📊",
      label: "Consistency",
      value: consistency,
      unit: "%",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: "🏆",
      label: "Best Habit",
      value: bestHabit || "No data yet",
      isText: true,
      gradient: "from-yellow-500 to-amber-500",
    },
  ];

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">
          Track your progress and stay motivated
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="stat-card"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className={`stat-gradient ${stat.gradient}`}></div>
            <div className="stat-content">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-info">
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">
                  {stat.isText ? (
                    <span className="stat-text">{stat.value}</span>
                  ) : (
                    <>
                      <span className="stat-number">{stat.value}</span>
                      {stat.total && (
                        <span className="stat-total">/{stat.total}</span>
                      )}
                      {stat.unit && (
                        <span className="stat-unit"> {stat.unit}</span>
                      )}
                    </>
                  )}
                </div>
                {stat.percentage !== undefined && (
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${stat.percentage}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {habits.length > 0 && (
        <div className="quick-stats">
          <h2 className="section-title">Quick Overview</h2>
          <div className="overview-cards">
            <div className="overview-card">
              <div className="overview-icon">📈</div>
              <div className="overview-content">
                <div className="overview-value">{habits.length}</div>
                <div className="overview-label">Active Habits</div>
              </div>
            </div>
            <div className="overview-card">
              <div className="overview-icon">✨</div>
              <div className="overview-content">
                <div className="overview-value">{totalDone}</div>
                <div className="overview-label">Total Completions</div>
              </div>
            </div>
            <div className="overview-card">
              <div className="overview-icon">🎯</div>
              <div className="overview-content">
                <div className="overview-value">
                  {habits.filter((h) => calculateStreak(logs[h.id]) > 0).length}
                </div>
                <div className="overview-label">Current Streaks</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}