import { Link } from 'react-router-dom';
import { BarChart3, ShieldAlert, Newspaper, Lightbulb, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function GuidePage() {
  const { isAuthenticated } = useAuth();

  const steps = [
    {
      num: '01',
      icon: BarChart3,
      title: 'Checks Market & Company Health',
      description:
        'Looks at price stability, trading volume, debt levels, revenue growth, and whether the company is officially regulated.',
    },
    {
      num: '02',
      icon: ShieldAlert,
      title: 'Screens for Scam Warning Signs',
      description:
        'Flags classic fraud patterns such as guaranteed high monthly returns, unregistered brokers, withdrawal fee traps, and artificial hype.',
    },
    {
      num: '03',
      icon: Newspaper,
      title: 'Reads News & Public Mood',
      description:
        'Reviews financial headlines and investor discussions to see if overall coverage is Positive, Neutral, or Negative.',
    },
    {
      num: '04',
      icon: Lightbulb,
      title: 'Explains the Score in Plain English',
      description:
        'Generates a 0–100 Investment Safety Score, a clear Low/Medium/High Risk label, and simple reasons showing what helped or hurt the score.',
    },
  ];

  return (
    <main className="container page-section">
      <div style={{ maxWidth: 740, marginBottom: 28 }}>
        <h1 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', marginBottom: 10 }}>
          How TradeGuard AI Protects Investors
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
          Instead of showing confusing technical numbers, TradeGuard AI combines four checks into a
          clear safety rating anyone can understand.
        </p>
      </div>

      <div className="dashboard-two-col" style={{ marginBottom: 28 }}>
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <article key={step.num} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon size={20} />
                </div>
                <span className="mono" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  STEP {step.num}
                </span>
              </div>
              <h2 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{step.title}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                {step.description}
              </p>
            </article>
          );
        })}
      </div>

      <section className="card">
        <h2 style={{ fontSize: '1.18rem', marginBottom: 12 }}>Understanding Your Safety Score</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--low-bg)', border: '1px solid var(--low-border)' }}>
            <div className="mono" style={{ fontWeight: 700, color: 'var(--low)', fontSize: '1.05rem' }}>
              70 – 100 • Low Risk
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Regulated entity with steady financials and no scam signs. Normal market investing rules still apply.
            </p>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--medium-bg)', border: '1px solid var(--medium-border)' }}>
            <div className="mono" style={{ fontWeight: 700, color: 'var(--medium)', fontSize: '1.05rem' }}>
              40 – 69 • Medium Risk
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Higher price swings, mixed news mood, or missing verification. Invest cautiously and size positions modestly.
            </p>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--high-bg)', border: '1px solid var(--high-border)' }}>
            <div className="mono" style={{ fontWeight: 700, color: 'var(--high)', fontSize: '1.05rem' }}>
              0 – 39 • High Risk / Scam Alert
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Strong scam indicators, unrealistic profit promises, or missing registration. Avoid sending money.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <Link to={isAuthenticated ? '/dashboard' : '/login'} className="btn btn-primary">
            {isAuthenticated ? 'Go to Dashboard' : 'Sign In to Check an Investment'}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
