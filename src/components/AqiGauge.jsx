import React from "react";
export default function AqiGauge({ aqi = 42 }) {
  const getStatus = (value) => {
    if (value <= 50) return "Good";
    if (value <= 100) return "Moderate";
    if (value <= 150) return "Unhealthy for Sensitive Groups";
    if (value <= 200) return "Unhealthy";
    if (value <= 300) return "Very Unhealthy";
    return "Hazardous";
  };

  const status = getStatus(aqi);

  return (
    <div className="aqi-gauge">
      <div className="gauge-circle">
        <span className="gauge-label">AQI</span>
        <h2>{aqi}</h2>
        <span className="gauge-status">{status}</span>
      </div>

      <p>Air Quality Index</p>
    </div>
  );
}
