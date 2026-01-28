import { useHabits } from "../context/HabitContext";

export default function Settings() {
  const { habits, logs, setHabits, setLogs } = useHabits();

  // RESET CURRENT MONTH LOGS
  const resetCurrentMonth = () => {
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const updatedLogs = {};

    Object.keys(logs).forEach(habitId => {
      const habitLogs = logs[habitId] || {};
      const filtered = {};

      Object.keys(habitLogs).forEach(date => {
        if (!date.startsWith(`${year}-${String(month).padStart(2, "0")}`)) {
          filtered[date] = habitLogs[date];
        }
      });

      if (Object.keys(filtered).length > 0) {
        updatedLogs[habitId] = filtered;
      }
    });

    setLogs(updatedLogs);
    alert("Current month reset successfully");
  };

  // CLEAR EVERYTHING
  const clearAllData = () => {
    const confirm = window.confirm(
      "This will delete ALL habits and logs. Are you sure?"
    );
    if (!confirm) return;

    setHabits([]);
    setLogs({});
    alert("All data cleared");
  };

  // EXPORT CSV
  const exportCSV = () => {
    let csv = "Habit,Date,Completed\n";

    habits.forEach(h => {
      const habitLogs = logs[h.id] || {};
      Object.keys(habitLogs).forEach(date => {
        csv += `${h.name},${date},${habitLogs[date]}\n`;
      });
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "habit-tracker-data.csv";
    a.click();
  };

  return (
    <div className="fade-in">
      <h2>Settings</h2>

      {/* DATA */}
      <div className="card">
        <h3>Data Management</h3>
        <button onClick={resetCurrentMonth}>🔄 Reset Current Month</button>
        <button onClick={exportCSV}>📤 Export CSV</button>
      </div>

      {/* DANGER */}
      <div className="card" style={{ marginTop: "20px", border: "1px solid #ef4444" }}>
        <h3 style={{ color: "#ef4444" }}>Danger Zone</h3>
        <button
          onClick={clearAllData}
          style={{ background: "#ef4444", color: "white" }}
        >
          🗑 Clear All Data
        </button>
      </div>

      {/* INFO */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>App Info</h3>
        <p><b>Version:</b> 1.0.0</p>
        <p><b>Built with:</b> React, Flask, MongoDB</p>
        <p><b>Developer:</b> Soham</p>
      </div>
    </div>
  );
}
