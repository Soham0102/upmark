import { createContext, useContext, useEffect, useState } from "react";
import API from "../api/api";

const HabitContext = createContext();

export function HabitProvider({ children }) {
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState({});

  // -----------------------
  // LOAD HABITS FROM BACKEND
  // -----------------------
  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    const res = await API.get("/habits");
    setHabits(res.data);

    // also fetch logs for each habit
    const allLogs = {};
    for (let habit of res.data) {
      const logsRes = await API.get(`/logs/${habit.id}`);
      const habitLogs = {};
      logsRes.data.forEach(l => {
        habitLogs[l.date] = true;
      });
      allLogs[habit.id] = habitLogs;
    }
    setLogs(allLogs);
  };

  // -----------------------
  // ADD HABIT
  // -----------------------
  const addHabit = async (name) => {
    const res = await API.post("/habits", { name });
    setHabits(prev => [...prev, res.data]);
  };

  // -----------------------
  // DELETE HABIT
  // -----------------------
  const deleteHabit = async (id) => {
    await API.delete(`/habits/${id}`);
    setHabits(prev => prev.filter(h => h.id !== id));
    setLogs(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  // -----------------------
  // TOGGLE LOG
  // -----------------------
  const toggleLog = async (habitId, dateKey) => {
    const res = await API.post("/logs", {
      habitId,
      date: dateKey
    });

    setLogs(prev => ({
      ...prev,
      [habitId]: {
        ...prev[habitId],
        [dateKey]: res.data.completed
      }
    }));
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        logs,
        addHabit,
        deleteHabit,
        toggleLog
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export const useHabits = () => useContext(HabitContext);
