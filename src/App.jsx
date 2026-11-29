import React from "react";
import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import DashboardView from "./components/DashboardView.jsx";
import AqiCheckerView from "./components/AqiCheckerView.jsx";
import AiAssistantView from "./components/AiAssistantView.jsx";
import SafetyTipsView from "./components/SafetyTipsView.jsx";
import DailyPlannerView from "./components/DailyPlannerView.jsx";
import AboutView from "./components/AboutView.jsx";

export default function App() {
  const [page, setPage] = useState("Dashboard");

  const pages = {
    Dashboard: <DashboardView />,
    "AQI Checker": <AqiCheckerView />,
    "AI Assistant": <AiAssistantView />,
    "Safety Tips": <SafetyTipsView />,
    "Daily Planner": <DailyPlannerView />,
    About: <AboutView />
  };

  return (
    <div className="app-layout">
      <Sidebar page={page} setPage={setPage} />

      <main className="main-content">
        <header className="topbar">
          <span className="brand-dot" />
          <span>SmogSafe AI</span>
          <span className="live-label">AIR QUALITY PLATFORM</span>
        </header>

        {pages[page] || <DashboardView />}
      </main>
    </div>
  );
}
