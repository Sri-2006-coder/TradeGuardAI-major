import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  Lightbulb,
  Newspaper,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { RiskBadge } from '../components/RiskBadge';

export function LandingPage() {
  const { isAuthenticated, loginDemo } = useAuth();
  const navigate = useNavigate();
  const [demoLoading, setDemoLoading] = useState(false);

  const handleDemoStart = async () => {
    setDemoLoading(true);
    try {
      await loginDemo();
      navigate('/dashboard');
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={14} />
              Explainable Investment Safety & Scam Protection
            </div>
            <h1 className="hero-title">
              Know if an investment is safe—and understand{' '}
              <span style={{ color: 'var(--accent)' }}>exactly why</span>.
            </h1>
            <p className="hero-lead">
              TradeGuard AI brings together company health, market trends, financial news mood, and
              scam red-flag checks into one clear <strong>0–100 Investment Safety Score</strong>{' '}
              written in plain English.
            </p>

            <div className="hero-cta-row">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn btn-primary">
                  Open My Dashboard
                  <ArrowRight size={16} />
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleDemoStart}
                    disabled={demoLoading}
                  >
                    {demoLoading ? 'Signing in...' : 'Try Live Demo Dashboard'}
                    <ArrowRight size={16} />
                  </button>
                  <Link to="/register" className="btn btn-secondary">
                    Create Free Account
                  </Link>
                </>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={15} color="var(--low)" />
                Instant 0–100 Safety Score
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={15} color="var(--low)" />
                Detects Unrealistic Return Scams
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={15} color="var(--low)" />
                Clear Factor-by-Factor Reasons
              </span>
            </div>
          </div>

          <div className="card" style={{ boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
              Sample Investor Comparison
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: 'var(--low-bg)',
                  border: '1px solid var(--low-border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>Apple Inc. (AAPL)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Regulated Public Stock
                    </div>
                  </div>
                  <RiskBadge riskLevel="Low Risk" />
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
                  <span className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--low)' }}>
                    88
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    / 100 Safety Score
                  </span>
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Audited earnings, regulated exchange listing, and positive news mood.
                </p>
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: 'var(--high-bg)',
                  border: '1px solid var(--high-border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>Apex Crypto Yield (APXY)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unregistered High-Yield Offer
                    </div>
                  </div>
                  <RiskBadge riskLevel="High Risk" />
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
                  <span className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--high)' }}>
                    14
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    / 100 Safety Score
                  </span>
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Red flags: promises "guaranteed 18% monthly profit" with no regulator license.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div style={{ marginBottom: 18 }}>
          <h2 style={{ fontSize: '1.45rem' }}>Everything an Everyday Investor Needs</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 4 }}>
            No confusing charts or technical jargon—just clear answers before you invest.
          </p>
        </div>

        <div className="feature-grid">
          <article className="card">
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center', marginBottom: 14 }}>
              <ShieldCheck size={20} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>Unified Safety Score</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Combines financial health, news mood, and fraud signals into one clear 0–100 score and
              Low, Medium, or High Risk rating.
            </p>
          </article>

          <article className="card">
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--high-bg)', color: 'var(--high)', display: 'grid', placeItems: 'center', marginBottom: 14 }}>
              <ShieldAlert size={20} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>Scam & Red Flag Alerts</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Spots unrealistic "guaranteed profit" claims, unlicensed platforms, withdrawal traps,
              and abnormal trading activity.
            </p>
          </article>

          <article className="card">
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--low-bg)', color: 'var(--low)', display: 'grid', placeItems: 'center', marginBottom: 14 }}>
              <Newspaper size={20} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>News & Public Mood</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Reads financial headlines and public commentary to show whether coverage is Positive,
              Neutral, or Negative.
            </p>
          </article>

          <article className="card">
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--medium-bg)', color: 'var(--medium)', display: 'grid', placeItems: 'center', marginBottom: 14 }}>
              <Lightbulb size={20} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>Clear Explanations</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Shows the exact reasons behind every rating—plus simple, practical recommendations on
              what to do next.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
