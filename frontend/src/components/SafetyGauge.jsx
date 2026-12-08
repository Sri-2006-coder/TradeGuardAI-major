export function SafetyGauge({ score, riskLevel }) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    riskLevel === 'Low Risk'
      ? 'var(--low)'
      : riskLevel === 'Medium Risk'
      ? 'var(--medium)'
      : 'var(--high)';

  const plainLabel =
    riskLevel === 'Low Risk'
      ? 'Strong Safety Profile'
      : riskLevel === 'Medium Risk'
      ? 'Proceed With Caution'
      : 'Danger / Scam Warning';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <div style={{ position: 'relative', width: 164, height: 164 }}>
        <svg width="164" height="164" viewBox="0 0 164 164" role="img" aria-label={`Investment Safety Score ${clamped} out of 100`}>
          <circle
            cx="82"
            cy="82"
            r={radius}
            fill="none"
            stroke="var(--bg-subtle)"
            strokeWidth="12"
          />
          <circle
            cx="82"
            cy="82"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 82 82)"
            style={{ transition: 'stroke-dashoffset 0.55s ease' }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span className="mono" style={{ fontSize: '2.35rem', fontWeight: 700, lineHeight: 1 }}>
            {clamped}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
            out of 100
          </span>
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: strokeColor }}>{plainLabel}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Higher score = safer investment
        </div>
      </div>
    </div>
  );
}
