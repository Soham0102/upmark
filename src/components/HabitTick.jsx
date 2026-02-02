import "./HabitTick.css";

export default function HabitTick({ checked, onClick }) {
  return (
    <div
      className={`habit-tick ${checked ? "checked" : ""}`}
      onClick={onClick}
      title={checked ? "Completed" : "Not completed"}
    >
      {checked && "✓"}
    </div>
  );
}
