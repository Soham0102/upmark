import { useState } from "react";
import { useHabits } from "../context/HabitContext";
import AddHabitModal from "../components/AddHabitModal";
import HabitGrid from "../components/HabitGrid";

export default function Habits() {
  const [show, setShow] = useState(false);
  const { habits } = useHabits();

  return (
    <div className="page-container fade-in">
      <div className="page-header-with-action">
        <div>
          <h1 className="page-title">Your Habits</h1>
          <p className="page-subtitle">
            {habits.length === 0
              ? "Start building better habits today"
              : `Tracking ${habits.length} habit${habits.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button className="btn-primary add-habit-btn" onClick={() => setShow(true)}>
          <span className="btn-icon">+</span>
          <span>Add Habit</span>
        </button>
      </div>

      <HabitGrid />
      {show && <AddHabitModal close={() => setShow(false)} />}
    </div>
  );
}