import { useEffect, useState } from "react";
import { useHabits } from "../context/HabitContext";
import { getDaysInMonth, getMonthName } from "../utils/dateUtils";
import { calculateStreak } from "../utils/streakUtils";
import "../styles/grid.css";

export default function HabitGrid() {
  const { habits, logs, toggleLog, deleteHabit } = useHabits();

  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      if (now.getMonth() !== month || now.getFullYear() !== year) {
        setMonth(now.getMonth());
        setYear(now.getFullYear());
      }
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, [month, year]);

  const totalDays = getDaysInMonth(year, month);
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No habits yet</h3>
        <p>Click the button above to create your first habit!</p>
      </div>
    );
  }

  return (
    <>
      <div className="month-navigation">
        <button className="nav-btn" onClick={prevMonth}>
          ←
        </button>
        <h3 className="month-title">
          {getMonthName(month)} {year}
        </h3>
        <button className="nav-btn" onClick={nextMonth}>
          →
        </button>
      </div>

      <div className="habit-grid-wrapper">
        <table className="habit-table">
          <thead>
            <tr>
              <th className="habit-name-header">Habit</th>
              {days.map((d) => (
                <th key={d} className="day-header">
                  {d}
                </th>
              ))}
              <th className="action-header"></th>
            </tr>
          </thead>

          <tbody>
            {habits.map((habit, idx) => {
              const streak = calculateStreak(logs[habit.id]);
              return (
                <tr
                  key={habit.id}
                  className="habit-row"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <td className="habit-name-cell">
                    <div className="habit-name-content">
                      <span className="habit-text">{habit.name}</span>
                      <div className="streak-badge">
                        <span className="fire-icon">🔥</span>
                        <span className="streak-number">{streak}</span>
                      </div>
                    </div>
                  </td>

                  {days.map((d) => {
                    const dateKey = `${year}-${String(month + 1).padStart(
                      2,
                      "0"
                    )}-${String(d).padStart(2, "0")}`;
                    const checked = logs[habit.id]?.[dateKey];

                    return (
                      <td
                        key={d}
                        className={`habit-cell ${checked ? "checked" : ""}`}
                        onClick={() => toggleLog(habit.id, dateKey)}
                      >
                        {checked && <span className="check-icon">✓</span>}
                      </td>
                    );
                  })}

                  <td className="delete-cell">
                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (
                          window.confirm(
                            `Delete "${habit.name}"? This cannot be undone.`
                          )
                        ) {
                          deleteHabit(habit.id);
                        }
                      }}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}