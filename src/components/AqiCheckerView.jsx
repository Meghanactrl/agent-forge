import React, { useState, useEffect } from "react";

import AqiGauge from "./AqiGauge.jsx";

import {
  AQI_CATEGORIES,
  OUTDOOR_ACTIVITIES,
  SAMPLE_PRESETS,
  validateAqiForm,
  generateHealthAnalysis,
} from "../data/aqiEngine.js";

import {
  IconGauge,
  IconShield,
  IconAlert,
} from "./Icons.jsx";

const emptyProfile = {
  city: "",
  aqi: 0,
  activity: "",
  duration: 0,
  hasPurifier: false,
  isSample: false,
};

export default function AqiCheckerView({
  profile = emptyProfile,
  onApplyProfile = () => {},
  onNavigate = () => {},
}) {
  const safeProfile = {
    ...emptyProfile,
    ...(profile || {}),
  };

  const [form, setForm] = useState({
    city: safeProfile.city || "",
    aqi:
      safeProfile.aqi === "" ||
      safeProfile.aqi == null
        ? ""
        : String(safeProfile.aqi),
    activity: safeProfile.activity || "",
    duration:
      safeProfile.duration === "" ||
      safeProfile.duration == null
        ? ""
        : String(safeProfile.duration),
    hasPurifier: Boolean(safeProfile.hasPurifier),
  });

  const [errors, setErrors] = useState({});
  const [feedbackMsg, setFeedbackMsg] = useState("");

  useEffect(() => {
    const currentProfile = {
      ...emptyProfile,
      ...(profile || {}),
    };

    setForm({
      city: currentProfile.city || "",
      aqi:
        currentProfile.aqi === "" ||
        currentProfile.aqi == null
          ? ""
          : String(currentProfile.aqi),
      activity: currentProfile.activity || "",
      duration:
        currentProfile.duration === "" ||
        currentProfile.duration == null
          ? ""
          : String(currentProfile.duration),
      hasPurifier: Boolean(
        currentProfile.hasPurifier
      ),
    });
  }, [profile]);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));

    setFeedbackMsg("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateAqiForm(form);

    if (
      Object.keys(validationErrors).length > 0
    ) {
      setErrors(validationErrors);
      setFeedbackMsg("");
      return;
    }

    const updatedProfile = {
      city: form.city.trim(),
      aqi: Number(form.aqi),
      activity: form.activity,
      duration: Number(form.duration),
      hasPurifier: Boolean(form.hasPurifier),
      isSample: false,
    };

    onApplyProfile(updatedProfile);

    setFeedbackMsg(
      "Your AQI profile has been updated successfully!"
    );
  };

  const handlePreset = (preset) => {
    const sampleProfile = {
      ...preset,
      isSample: true,
    };

    onApplyProfile(sampleProfile);

    setErrors({});

    setFeedbackMsg(
      `Loaded sample demo profile: ${preset.label}. This is sample data, not live air quality data.`
    );
  };

  const analysis = generateHealthAnalysis(
    safeProfile
  );

  return (
    <div className="stack-lg">
      {/* Sample Presets */}
      <div className="glass-card">
        <div
          className="card-header"
          style={{ marginBottom: 10 }}
        >
          <div>
            <h2 className="card-title">
              Quick Sample Demo Presets
            </h2>

            <p className="card-subtitle">
              Test different pollution scenarios
              using demonstration sample data only.
            </p>
          </div>
        </div>

        <div className="preset-row">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="preset-chip"
              onClick={() => handlePreset(preset)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {/* AQI Form */}
        <div className="glass-card">
          <div className="card-header">
            <div className="card-title-group">
              <div className="card-icon">
                <IconGauge />
              </div>

              <div>
                <h2 className="card-title">
                  Manual AQI Checker
                </h2>

                <p className="card-subtitle">
                  Enter your city and AQI reading.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="stack-md"
          >
            <div className="form-grid">
              {/* City */}
              <div className="form-group">
                <label
                  className="form-label"
                  htmlFor="city-input"
                >
                  City Name
                </label>

                <input
                  id="city-input"
                  type="text"
                  className={`form-input ${
                    errors.city ? "input-error" : ""
                  }`}
                  placeholder="Enter your city"
                  value={form.city}
                  onChange={(e) =>
                    handleChange(
                      "city",
                      e.target.value
                    )
                  }
                />

                {errors.city && (
                  <span className="error-text">
                    {errors.city}
                  </span>
                )}
              </div>

              {/* AQI */}
              <div className="form-group">
                <label
                  className="form-label"
                  htmlFor="aqi-input"
                >
                  Manual AQI Value (0–500)
                </label>

                <input
                  id="aqi-input"
                  type="number"
                  min="0"
                  max="500"
                  step="1"
                  className={`form-input ${
                    errors.aqi ? "input-error" : ""
                  }`}
                  placeholder="Enter AQI value"
                  value={form.aqi}
                  onChange={(e) =>
                    handleChange(
                      "aqi",
                      e.target.value
                    )
                  }
                />

                {errors.aqi ? (
                  <span className="error-text">
                    {errors.aqi}
                  </span>
                ) : (
                  <span className="form-hint">
                    0–50 Good • 51–100 Moderate • 101+ Unhealthy
                  </span>
                )}
              </div>

              {/* Activity */}
              <div className="form-group">
                <label
                  className="form-label"
                  htmlFor="activity-select"
                >
                  Outdoor Activity
                </label>

                <select
                  id="activity-select"
                  className={`form-select ${
                    errors.activity
                      ? "input-error"
                      : ""
                  }`}
                  value={form.activity}
                  onChange={(e) =>
                    handleChange(
                      "activity",
                      e.target.value
                    )
                  }
                >
                  <option value="">
                    Select activity
                  </option>

                  {OUTDOOR_ACTIVITIES.map(
                    (act) => (
                      <option
                        key={act.value}
                        value={act.value}
                      >
                        {act.label}
                      </option>
                    )
                  )}
                </select>

                {errors.activity && (
                  <span className="error-text">
                    {errors.activity}
                  </span>
                )}
              </div>

              {/* Duration */}
              <div className="form-group">
                <label
                  className="form-label"
                  htmlFor="duration-input"
                >
                  Duration Outside (minutes)
                </label>

                <input
                  id="duration-input"
                  type="number"
                  min="0"
                  max="720"
                  className={`form-input ${
                    errors.duration
                      ? "input-error"
                      : ""
                  }`}
                  placeholder="e.g. 45"
                  value={form.duration}
                  onChange={(e) =>
                    handleChange(
                      "duration",
                      e.target.value
                    )
                  }
                />

                {errors.duration && (
                  <span className="error-text">
                    {errors.duration}
                  </span>
                )}
              </div>

              {/* Purifier */}
              <div className="form-group full">
                <span className="form-label">
                  Do you have an Air Purifier indoors?
                </span>

                <div className="toggle-group">
                  <button
                    type="button"
                    className={`toggle-btn ${
                      form.hasPurifier
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      handleChange(
                        "hasPurifier",
                        true
                      )
                    }
                  >
                    Yes, I have a purifier
                  </button>

                  <button
                    type="button"
                    className={`toggle-btn ${
                      !form.hasPurifier
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      handleChange(
                        "hasPurifier",
                        false
                      )
                    }
                  >
                    No air purifier
                  </button>
                </div>
              </div>
            </div>

            {/* Feedback */}
            {feedbackMsg && (
              <div
                className="alert-banner"
                style={{
                  background: "#ecfdf5",
                  border: "1px solid #a7f3d0",
                  color: "#065f46",
                }}
              >
                <IconShield size={18} />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {/* Buttons */}
            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <button
                type="submit"
                className="btn btn-primary"
              >
                Analyze Air Quality
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  onNavigate("Dashboard")
                }
              >
                View Full Dashboard
              </button>
            </div>
          </form>
        </div>

        {/* Result Preview */}
        <div className="glass-card">
          <div className="card-header">
            <div className="card-title-group">
              <div className="card-icon">
                <IconShield />
              </div>

              <div>
                <h2 className="card-title">
                  Instant Safety Assessment
                </h2>

                <p className="card-subtitle">
                  {safeProfile.city ||
                    "Your city"}{" "}
                  •{" "}
                  {safeProfile.isSample
                    ? "Sample Demo Data"
                    : "User-Entered Value"}
                </p>
              </div>
            </div>
          </div>

          <AqiGauge
            aqi={safeProfile.aqi}
            isSample={safeProfile.isSample}
          />

          <div
            className="stack-md"
            style={{ marginTop: 14 }}
          >
            <div
              className="alert-banner"
              style={{
                background: analysis.category.bg,
                border: `1px solid ${analysis.category.border}`,
                color:
                  analysis.category.textColor,
              }}
            >
              <IconAlert size={18} />

              <div>
                <strong>
                  Activity Recommendation:
                </strong>{" "}
                {analysis.outdoorDecision}
              </div>
            </div>

            <div>
              <h3
                style={{
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                Mask & Sensitive Individuals
              </h3>

              <p
                style={{
                  fontSize: "0.86rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.5,
                  marginBottom: 8,
                }}
              >
                {analysis.maskAdvice}
              </p>

              <ul className="bullet-list">
                {analysis.sensitiveAdvice.map(
                  (tip, i) => (
                    <li key={i}>
                      <span className="bullet-dot" />
                      <span>{tip}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* AQI Classification */}
      <div className="glass-card">
        <h3
          className="card-title"
          style={{ marginBottom: 12 }}
        >
          AQI Classification Reference
        </h3>

        <div className="aqi-scale-grid">
          {AQI_CATEGORIES.map((tier) => (
            <div
              key={tier.id}
              className={`aqi-tier-card ${
                tier.id === analysis.category.id
                  ? "active"
                  : ""
              }`}
              style={{
                backgroundColor: tier.bg,
                borderColor:
                  tier.id === analysis.category.id
                    ? tier.color
                    : tier.border,
              }}
            >
              <div
                className="aqi-tier-dot"
                style={{
                  backgroundColor: tier.color,
                }}
              />

              <div className="aqi-tier-range">
                {tier.min}–{tier.max}
              </div>

              <div
                className="aqi-tier-name"
                style={{
                  color: tier.textColor,
                }}
              >
                {tier.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
