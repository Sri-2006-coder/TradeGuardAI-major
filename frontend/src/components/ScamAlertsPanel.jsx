import { ShieldAlert, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

export function ScamAlertsPanel({ scamDetection, recommendations }) {
  const { isSuspicious, scamScore, redFlags, safetyChecks } = scamDetection;

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <ShieldAlert size={18} color={isSuspicious ? 'var(--high)' : 'var(--low)'} />
            Scam & Red Flag Check
          </h3>
          <p className="card-subtitle">
            Automated checks for fake return promises, unregistered platforms, and abnormal trading
          </p>
        </div>
        <span className={`badge ${isSuspicious ? 'badge-high' : 'badge-low'}`}>
          Scam Likelihood: <span className="mono">{scamScore}%</span>
        </span>
      </div>

      {redFlags.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
          {redFlags.map((flag, idx) => (
            <div
              key={idx}
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                background: flag.severity === 'Medium' ? 'var(--medium-bg)' : 'var(--high-bg)',
                border: `1px solid ${
                  flag.severity === 'Medium' ? 'var(--medium-border)' : 'var(--high-border)'
                }`,
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <AlertTriangle
                size={18}
                color={flag.severity === 'Medium' ? 'var(--medium)' : 'var(--high)'}
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  {flag.title}{' '}
                  <span style={{ fontSize: '0.76rem', fontWeight: 600, opacity: 0.85 }}>
                    ({flag.severity} Alert)
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                  {flag.plainExplanation}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 12,
            background: 'var(--low-bg)',
            border: '1px solid var(--low-border)',
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: '0.88rem',
            fontWeight: 600,
            color: 'var(--low)',
          }}
        >
          <CheckCircle2 size={18} />
          No scam red flags or suspicious return promises detected.
        </div>
      )}

      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Safety Verification Checklist
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
          {safetyChecks.map((check, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.87rem',
                color: check.passed ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {check.passed ? (
                <CheckCircle2 size={16} color="var(--low)" style={{ flexShrink: 0 }} />
              ) : (
                <XCircle size={16} color="var(--high)" style={{ flexShrink: 0 }} />
              )}
              <span>{check.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          What You Should Do
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {recommendations.map((rec, idx) => (
            <div
              key={idx}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--bg-subtle)',
                borderLeft: `3px solid ${
                  rec.priority === 'danger'
                    ? 'var(--high)'
                    : rec.priority === 'caution'
                    ? 'var(--medium)'
                    : rec.priority === 'positive'
                    ? 'var(--low)'
                    : 'var(--accent)'
                }`,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{rec.title}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                {rec.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
