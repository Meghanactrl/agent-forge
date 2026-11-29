import {
  Wind,
  Activity,
  ShieldCheck,
  Bot
} from "./Icons.jsx";

import AqiGauge from "./AqiGauge.jsx";

export default function DashboardView() {
  return (
    <div className="dashboard-view">
      <section className="welcome-section">
        <div>
          <span className="welcome-tag">
            SMART ENVIRONMENT MONITORING
          </span>

          <h2>Stay Safe, Breathe Better</h2>

          <p>
            Monitor air quality and protect your
            health with SmogSafe AI.
          </p>
        </div>

        <Wind size={60} />
      </section>

      <section className="dashboard-content">
        <div className="aqi-main-card">
          <h3>Current Air Quality</h3>

          <AqiGauge aqi={42} />

          <p className="aqi-description">
            The air quality is good. Enjoy your
            outdoor activities!
          </p>
        </div>

        <div className="dashboard-features">
          <div className="feature-card">
            <Activity size={26} />
            <h3>AQI Checker</h3>
            <p>Check air pollution levels</p>
          </div>

          <div className="feature-card">
            <Bot size={26} />
            <h3>AI Assistant</h3>
            <p>Get environmental answers</p>
          </div>

          <div className="feature-card">
            <ShieldCheck size={26} />
            <h3>Safety Tips</h3>
            <p>Learn how to stay protected</p>
          </div>

          <div className="feature-card">
            <Wind size={26} />
            <h3>Clean Air</h3>
            <p>Make healthier choices</p>
          </div>
        </div>
      </section>
    </div>
  );
}
