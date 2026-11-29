import React from 'react';
import { IconInfo, IconShield, IconWind } from './Icons.jsx';

export default function AboutView({ onNavigate }) {
  return (
    <div className="stack-lg">
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-group">
            <div className="card-icon">
              <IconWind />
            </div>
            <div>
              <h2 className="card-title">About SmogSafe AI – Urban Air Quality Assistant</h2>
              <p className="card-subtitle">
                Helping urban residents understand air pollution and make safer daily decisions
              </p>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.92rem', lineHeight: 1.65, color: 'var(--text-secondary)', marginBottom: 16 }}>
          <strong>SmogSafe AI</strong> translates raw Air Quality Index (AQI) numbers into clear,
          personalized daily guidance. Instead of leaving users guessing what an AQI of 165 means
          for a morning run or a child’s commute, SmogSafe AI combines your manually entered AQI,
          activity intensity, exposure duration, and indoor air purifier access into practical safety
          decisions.
        </p>

        <div className="grid-3">
          <div
            style={{
              padding: 16,
              borderRadius: 14,
              background: 'rgba(255,255,255,0.75)',
              border: '1px solid rgba(15,23,42,0.07)',
            }}
          >
            <h3 style={{ fontSize: '0.94rem', fontWeight: 700, marginBottom: 6, color: '#047857' }}>
              Transparent Manual & Sample Data
            </h3>
            <p style={{ fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
              SmogSafe AI never invents or fakes live sensor feeds. Every reading is clearly labeled
              as either a <strong>Manual Entry</strong> provided by you or a{' '}
              <strong>Sample Demo Preset</strong> for testing.
            </p>
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 14,
              background: 'rgba(255,255,255,0.75)',
              border: '1px solid rgba(15,23,42,0.07)',
            }}
          >
            <h3 style={{ fontSize: '0.94rem', fontWeight: 700, marginBottom: 6, color: '#0369a1' }}>
              Personalized Risk Scoring
            </h3>
            <p style={{ fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
              Our SmogSafe Safety Score (0–100) evaluates AQI severity alongside breathing intensity,
              minutes spent outdoors, and whether you have filtered indoor air recovery.
            </p>
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 14,
              background: 'rgba(255,255,255,0.75)',
              border: '1px solid rgba(15,23,42,0.07)',
            }}
          >
            <h3 style={{ fontSize: '0.94rem', fontWeight: 700, marginBottom: 6, color: '#4338ca' }}>
              Health Disclaimer
            </h3>
            <p style={{ fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
              Recommendations are educational and preventive. Individuals with asthma, COPD, or heart
              conditions should always follow their physician’s personalized medical plan.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('checker')}
          >
            <IconInfo size={17} />
            Check Your AQI Now
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('assistant')}
          >
            <IconShield size={17} />
            Open SmogSafe AI Assistant
          </button>
        </div>
      </div>
    </div>
  );
}
