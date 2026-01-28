import { useState } from "react";
import { useHabits } from "../context/HabitContext";
import "../styles/modal.css";

export default function AddHabitModal({ close }) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("🎯");
  const { addHabit } = useHabits();

  const emojis = ["🎯", "💪", "📚", "🏃", "🧘", "💧", "🍎", "😴", "✍️", "🎨"];

  const submit = () => {
    if (!name.trim()) return;
    addHabit(`${emoji} ${name}`);
    close();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") submit();
  };

  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>✨ Create New Habit</h3>
          <button className="modal-close" onClick={close}>×</button>
        </div>

        <div className="modal-body">
          <label className="input-label">Choose an icon</label>
          <div className="emoji-picker">
            {emojis.map((e) => (
              <button
                key={e}
                className={`emoji-btn ${emoji === e ? "selected" : ""}`}
                onClick={() => setEmoji(e)}
              >
                {e}
              </button>
            ))}
          </div>

          <label className="input-label">Habit name</label>
          <input
            className="habit-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., Morning meditation"
            autoFocus
          />
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={close}>
            Cancel
          </button>
          <button className="btn-primary" onClick={submit}>
            Create Habit
          </button>
        </div>
      </div>
    </div>
  );
}