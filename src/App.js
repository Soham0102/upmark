import { useState } from "react";
import { HabitProvider } from "./context/HabitContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import "./styles/global.css";

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <HabitProvider>
      <div className="app-container">
        <Sidebar setPage={setPage} />
        <main className="main-content">
          {page === "dashboard" && <Dashboard />}
          {page === "habits" && <Habits />}
          {page === "analytics" && <Analytics />}
          {page === "settings" && <Settings />}
        </main>
      </div>
    </HabitProvider>
  );
}