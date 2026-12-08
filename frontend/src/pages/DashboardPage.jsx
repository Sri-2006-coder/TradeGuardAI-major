import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, PlusCircle, Building2, ShieldAlert } from 'lucide-react';
import { analysisService } from '../services/analysisService';
import { RiskBadge } from '../components/RiskBadge';
import { SafetyGauge } from '../components/SafetyGauge';
import { ExplainabilityChart } from '../components/ExplainabilityChart';
import { ScamAlertsPanel } from '../components/ScamAlertsPanel';
import { MarketTrendChart } from '../components/MarketTrendChart';
import { SentimentPanel } from '../components/SentimentPanel';

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [investments] = useState(() => analysisService.getAllInvestments());
  const [query, setQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');

  const requestedId = searchParams.get('id');
  const [selectedId, setSelectedId] = useState(
    () => requestedId || investments[0]?.id || 'aapl'
  );

  useEffect(() => {
    if (requestedId && investments.some((item) => item.id === requestedId)) {
      setSelectedId(requestedId);
    }
  }, [requestedId, investments]);

  const filteredList = useMemo(() => {
    return investments.filter((item) => {
      const matchesRisk = riskFilter === 'All' || item.riskLevel === riskFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.symbol.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q);
      return matchesRisk && matchesQuery;
    });
  }, [investments, query, riskFilter]);

  const active =
    investments.find((item) => item.id === selectedId) ||
    filteredList[0] ||
    investments[0];

  const handleSelect = (id) => {
    setSelectedId(id);
    setSearchParams({ id });
  };

  return (
    <main className="container page-section">
      <div className="dashboard-topbar">
        <div>
          <h1 style={{ fontSize: '1.65rem' }}>Investment Safety Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: 2 }}>
            Select an investment below to view its safety score, scam checks, and plain-English explanation.
          </p>
        </div>

        <Link to="/analyze" className="btn btn-primary">
          <PlusCircle size={16} />
          Check New Opportunity
        </Link>
      </div>

      {/* Search and Risk Filter */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        <div className="input-wrapper" style={{ flex: '1 1 280px', maxWidth: 420 }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 12, color: 'var(--text-muted)', pointerEvents: 'none' }}
          />
          <input
            type="search"
            className="form-input"
            style={{ paddingLeft: 38 }}
            placeholder="Search company, symbol, or offer..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search investments"
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Filter by risk level">
          {['All', 'Low Risk', 'Medium Risk', 'High Risk'].map((level) => (
            <button
              key={level}
              type="button"
              className={`btn ${riskFilter === level ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '7px 14px', fontSize: '0.84rem' }}
              onClick={() => setRiskFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Investment Selector Strip */}
      {filteredList.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', marginBottom: 24 }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            No tracked investments matched "{query}". Try clearing your search or{' '}
            <Link to="/analyze" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              analyze a custom opportunity
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="selector-strip">
          {filteredList.map((item) => {
            const isActive = item.id === active?.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`selector-card ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span className="mono" style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--accent)' }}>
                    {item.symbol}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      color:
                        item.riskLevel === 'Low Risk'
                          ? 'var(--low)'
                          : item.riskLevel === 'Medium Risk'
                          ? 'var(--medium)'
                          : 'var(--high)',
                    }}
                  >
                    {item.safetyScore}/100
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.93rem', color: 'var(--text-primary)' }}>
                  {item.name}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginTop: 2 }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.sector}</span>
                  <RiskBadge riskLevel={item.riskLevel} />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Investment Full Assessment */}
      {active && (
        <>
          {active.scamDetection.isSuspicious && (
            <div
              role="alert"
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                background: 'var(--high-bg)',
                border: '1px solid var(--high-border)',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <ShieldAlert size={22} color="var(--high)" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, color: 'var(--high)', fontSize: '0.96rem' }}>
                  Scam Warning: Potential Fraud Indicators Detected for {active.name}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  Review the Scam & Red Flag Check below before transferring any money or sharing personal details.
                </div>
              </div>
            </div>
          )}

          <section className="dashboard-hero-grid">
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <SafetyGauge score={active.safetyScore} riskLevel={active.riskLevel} />
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <h2 style={{ fontSize: '1.45rem' }}>{active.name}</h2>
                      <span className="badge badge-neutral mono">{active.symbol}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      <Building2 size={14} />
                      <span>{active.sector}</span>
                      <span>•</span>
                      <span>{active.type}</span>
                    </div>
                  </div>
                  <RiskBadge riskLevel={active.riskLevel} />
                </div>

                <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                  {active.verdictSummary}
                </p>
              </div>

              <div className="kpi-grid">
                <div className="kpi-box">
                  <div className="kpi-label">Price & Change</div>
                  <div className="kpi-value mono">
                    {active.marketData.currency}
                    {active.marketData.price}{' '}
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: active.marketData.changePercent >= 0 ? 'var(--low)' : 'var(--high)',
                      }}
                    >
                      ({active.marketData.changePercent >= 0 ? '+' : ''}
                      {active.marketData.changePercent}%)
                    </span>
                  </div>
                </div>

                <div className="kpi-box">
                  <div className="kpi-label">Price Stability</div>
                  <div className="kpi-value">{active.marketData.volatility}</div>
                </div>

                <div className="kpi-box">
                  <div className="kpi-label">Revenue / Return</div>
                  <div className="kpi-value">{active.companyData.revenueGrowth}</div>
                </div>

                <div className="kpi-box">
                  <div className="kpi-label">Regulation Status</div>
                  <div className="kpi-value" style={{ fontSize: '0.9rem' }}>
                    {active.companyData.regulatoryStatus}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="dashboard-two-col">
            <ExplainabilityChart factors={active.explainability} />
            <ScamAlertsPanel
              scamDetection={active.scamDetection}
              recommendations={active.recommendations}
            />
          </div>

          <div className="dashboard-two-col">
            <MarketTrendChart investment={active} />
            <SentimentPanel sentiment={active.sentiment} />
          </div>
        </>
      )}
    </main>
  );
}
