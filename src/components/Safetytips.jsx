import { ShieldCheck } from "./Icons.jsx";

const safetyTips = [
  {
    title: "Check Air Quality",
    description:
      "Check the AQI before going outdoors, especially on high pollution days."
  },
  {
    title: "Wear a Suitable Mask",
    description:
      "Use a well-fitting N95 mask when air pollution levels are high."
  },
  {
    title: "Avoid Heavy Outdoor Exercise",
    description:
      "Reduce intense outdoor activities when the air quality is poor."
  },
  {
    title: "Keep Windows Closed",
    description:
      "Close windows during periods of heavy outdoor pollution."
  },
  {
    title: "Protect Your Health",
    description:
      "If you experience breathing difficulty, move to cleaner air and seek medical help if needed."
  },
  {
    title: "Reduce Air Pollution",
    description:
      "Use public transport, avoid burning waste, and save energy."
  }
];

export default function SafetyTipsView() {
  return (
    <div className="safety-tips-view">
      <div className="safety-heading">
        <ShieldCheck size={30} />

        <div>
          <h2>Safety Tips</h2>
          <p>
            Simple ways to protect yourself from air pollution.
          </p>
        </div>
      </div>

      <div className="safety-tips-grid">
        {safetyTips.map((tip, index) => (
          <div className="safety-tip-card" key={index}>
            <div className="tip-number">
              {index + 1}
            </div>

            <h3>{tip.title}</h3>
            <p>{tip.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
