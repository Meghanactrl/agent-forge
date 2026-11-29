import React from "react";

export default function SafetyTipsView() {
  const tips = [
    {
      title: "Check AQI Before Going Out",
      description:
        "Check your area's air quality before planning outdoor activities.",
      icon: "🌫️",
      category: "Daily Routine",
    },
    {
      title: "Wear a Proper Mask",
      description:
        "During high pollution, use a well-fitting N95 or equivalent respirator outdoors.",
      icon: "😷",
      category: "Personal Safety",
    },
    {
      title: "Keep Windows Closed During Smog",
      description:
        "Keep windows and doors closed when outdoor pollution is high. Ventilate when air quality improves.",
      icon: "🏠",
      category: "Indoor Safety",
    },
    {
      title: "Avoid Outdoor Exercise",
      description:
        "Reduce running and strenuous outdoor activities during severe pollution.",
      icon: "🏃",
      category: "Health",
    },
    {
      title: "Reduce Indoor Smoke",
      description:
        "Avoid smoking, incense, candles and activities that create indoor smoke.",
      icon: "🚭",
      category: "Indoor Safety",
    },
    {
      title: "Choose Cleaner Transport",
      description:
        "Use public transport, carpool or combine trips to reduce vehicle emissions.",
      icon: "🚌",
      category: "Environment",
    },
  ];

  return (
    <div className="safety-tips">
      <div className="safety-header">
        <h1>Safety Tips</h1>
        <p>
          Simple ways to protect yourself and your family
          during winter smog.
        </p>
      </div>

      <div className="tips-grid">
        {tips.map((tip, index) => (
          <div className="tip-card" key={index}>
            <div className="tip-icon">{tip.icon}</div>

            <span className="tip-category">
              {tip.category}
            </span>

            <h3>{tip.title}</h3>

            <p>{tip.description}</p>
          </div>
        ))}
      </div>

      <div className="safety-alert">
        <h3>⚠️ During Severe Air Pollution</h3>
        <p>
          Stay indoors when possible, avoid strenuous
          outdoor activities, and follow local health
          advisories. People with breathing or heart
          problems should take extra precautions.
        </p>
      </div>
    </div>
  );
}
