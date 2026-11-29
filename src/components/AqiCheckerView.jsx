import React, { useState, useEffect } from 'react';
import AqiGauge from './AqiGauge.jsx';
import {
  AQI_CATEGORIES,
  OUTDOOR_ACTIVITIES,
  SAMPLE_PRESETS,
  validateAqiForm,
  generateHealthAnalysis,
} from '../data/aqiEngine.js';
import { IconGauge, IconShield, IconAlert } from './Icons.jsx';

export default function AqiCheckerView({ profile, onApplyProfile, onNavigate }) {
  const [form, setForm] = useState({
    city: profile.city.replace(' (Sample)', ''),
    aqi: String(profile.aqi),
    activity: profile.activity,
    duration: String(profile.duration),
    hasPurifier: profile.hasPurifier,
  });
  const [errors, setErrors] = useState({});
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    setForm({
      city: profile.city,
      aqi: String(profile.aqi),
      activity: profile.activity,
      duration: String(profile.duration),
      hasPurifier: profile.hasPurifier,
    });
  }, [profile]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setFeedbackMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateAqiForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedbackMsg('');
      return;
    }

    onApplyProfile({
      city: form.city.trim(),
      aqi: Number(form.aqi),
      activity: form.activity,
      duration: Number(form.duration),
      hasPurifier: Boolean(form.hasPurifier),
      isSample: false,
    });
    setFeedbackMsg('Manual AQI profile updated! Recommendations, Dashboard, and Daily Planner are now synced.');
  };

  const handlePreset = (preset) => {
    setErrors({});
    onApplyProfile({ ...preset });
    setFeedbackMsg(`Loaded sample demo profile: ${preset.label}. Remember: this is sample data, not live readings.`);
  };

  const analysis = generateHealthAnalysis(profile);

  return (
    <div className="stack-lg">
      {/* Sample Presets Banner */}
      <div className="glass-card">
        <div className="card-header" style={{ marginBottom: 10 }}>
          <div>
            <h2 className="card-title">Quick Sample Demo Presets</h2>
            <p className="card-subtitle">
              Test different pollution scenarios instantly (demonstration sample data only — not live sensor feeds)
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
        {/* Manual AQI Checker Form */}
        <div className="glass-card">
          <div className="card-header">
            <div className="card-title-group">
              <div className="card-icon">
                <IconGauge />
              </div>
              <div>
                <h2 className="card-title">Manual AQI Checker</h2>
                <p className="card-subtitle">
                  Enter an AQI reading you observed from your city weather/monitoring app
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="stack-md">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="city-input">
                  City Name
                </label>
                <input
                  id="city-input"
                  type="text"
                  className={`form-input ${errors.city ? 'input-error' : ''}`}
                  placeholder="e.g., Bengaluru, Delhi, London"
                  value={form.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                />
                {errors.city && <span className="error-text">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="aqi-input">
                  Manual AQI Value (0–500)
                </label>
                <input
                  id="aqi-input"
                  type="number"
                  min="0"
                  max="500"
                  step="1"
                  className={`form-input ${errors.aqi ? 'input-error' : ''}`}
                  placeholder="Enter integer 0 to 500"
                  value={form.aqi}
                  onChange={(e) => handleChange('aqi', e.target.value)}
                />
                {errors.aqi ? (
                  <span className="error-text">{errors.aqi}</span>
                ) : (
                  <span className="form-hint">0–50 Good • 51–100 Moderate • 101+ Unhealthy</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="activity-select">
                  Outdoor Activity
                </label>
                <select
                  id="activity-select"
                  className={`form-select ${errors.activity ? 'input-error' : ''}`}
                  value={form.activity}
                  onChange={(e) => handleChange('activity', e.target.value)}
                >
                  {OUTDOOR_ACTIVITIES.map((act) => (
                    <option key={act.value} value={act.value}>
                      {act.label}
                    </option>
                  ))}
                </select>
                {errors.activity && <span className="error-text">{errors.activity}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="duration-input">
                  Duration Outside (minutes)
                </label>
                <input
                  id="duration-input"
                  type="number"
                  min="0"
                  max="720"
                  className={`form-input ${errors.duration ? 'input-error' : ''}`}
                  placeholder="e.g., 45"
                  value={form.duration}
                  onChange={(e) => handleChange('duration', e.target.value)}
                />
                {errors.duration && <span className="error-text">{errors.duration}</span>}
              </div>

              <div className="form-group full">
                <span className="form-label">Do you have an Air Purifier indoors?</span>
                <div className="toggle-group">
                  <button
                    type="button"
                    className={`toggle-btn ${form.hasPurifier ? 'selected' : ''}`}
                    onClick={() => handleChange('hasPurifier', true)}
                  >
                    Yes, I have a purifier
                  </button>
                  <button
                    type="button"
                    className={`toggle-btn ${!form.hasPurifier ? 'selected' : ''}`}
                    onClick={() => handleChange('hasPurifier', false)}
                  >
                    No air purifier
                  </button>
                </div>
              </div>
            </div>

            {feedbackMsg && (
              <div
                className="alert-banner"
                style={{
                  background: '#ecfdf5',
                  border: '1px solid #a7f3d0',
                  color: '#065f46',
                }}
              >
                <IconShield size={18} />
                <span>{feedbackMsg}</span>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary">
                Analyze Air Quality
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('dashboard')}
              >
                View Full Dashboard
              </button>
            </div>
          </form>
        </div>

        {/* Live Result Preview */}
        <div className="glass-card">
          <div className="card-header">
            <div className="card-title-group">
              <div className="card-icon">
                <IconShield />
              </div>
              <div>
                <h2 className="card-title">Instant Safety Assessment</h2>
                <p className="card-subtitle">
                  {profile.city} • {profile.isSample ? 'Sample Demo Data' : 'User-Entered Value'}
                </p>
              </div>
            </div>
          </div>

          <AqiGauge aqi={profile.aqi} isSample={profile.isSample} />

          <div className="stack-md" style={{ marginTop: 14 }}>
            <div
              className="alert-banner"
              style={{
                background: analysis.category.bg,
                border: `1px solid ${analysis.category.border}`,
                color: analysis.category.textColor,
              }}
            >
              <IconAlert size={18} />
              <div>
                <strong>Activity Recommendation:</strong> {analysis.outdoorDecision}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: 6 }}>
                Mask & Sensitive Individuals
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>
                {analysis.maskAdvice}
              </p>
              <ul className="bullet-list">
                {analysis.sensitiveAdvice.map((tip, i) => (
                  <li key={i}>
                    <span className="bullet-dot" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Category Legend */}
      <div className="glass-card">
        <h3 className="card-title" style={{ marginBottom: 12 }}>
          AQI Classification Reference
        </h3>
        <div className="aqi-scale-grid">
          {AQI_CATEGORIES.map((tier) => (
            <div
              key={tier.id}
              className={`aqi-tier-card ${tier.id === analysis.category.id ? 'active' : ''}`}
              style={{
                backgroundColor: tier.bg,
                borderColor: tier.id === analysis.category.id ? tier.color : tier.border,
              }}
            >
              <div className="aqi-tier-dot" style={{ backgroundColor: tier.color }} />
              <div className="aqi-tier-range">
                {tier.min}–{tier.max}
              </div>
              <div className="aqi-tier-name" style={{ color: tier.textColor }}>
                {tier.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
