import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchCheck, Sparkles, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { analysisService } from '../services/analysisService';

export function AnalyzeCustomPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    symbol: '',
    sector: 'Technology',
    type: 'Public Stock',
    promisedAnnualReturn: '12',
    isRegulated: 'yes',
    pitchOrNewsText: '',
  });

  const [touchedName, setTouchedName] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const nameError =
    touchedName && form.name.trim().length < 2
      ? 'Please enter the company, app, or investment name.'
      : '';

  const fillSafeSample = () => {
    setForm({
      name: 'Microsoft Corporation',
      symbol: 'MSFT',
      sector: 'Cloud & Software',
      type: 'Public Stock',
      promisedAnnualReturn: '11',
      isRegulated: 'yes',
      pitchOrNewsText:
        'Audited quarterly earnings show steady cloud revenue growth, transparent SEC filings, and consistent dividend payouts.',
    });
    setTouchedName(false);
  };

  const fillScamSample = () => {
    setForm({
      name: 'Quantum Wealth Bot VIP',
      symbol: 'QWB',
      sector: 'Crypto / Automated Trading',
      type: 'High-Yield Investment Offer',
      promisedAnnualReturn: '180',
      isRegulated: 'no',
      pitchOrNewsText:
        'Join our Telegram VIP signal group for guaranteed 15% monthly profit with zero risk! Pay a small withdrawal fee to unlock referral bonus payouts.',
    });
    setTouchedName(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouchedName(true);
    if (form.name.trim().length < 2) return;

    setAnalyzing(true);
    try {
      const result = await analysisService.runCustomAssessment(form);
      navigate(`/dashboard?id=${result.id}`);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <main className="container page-section" style={{ maxWidth: 880 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.65rem', marginBottom: 6 }}>Analyze a New Investment Opportunity</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Enter basic details about any stock, trading app, or investment pitch to get a clear Safety
          Score, scam screening, and plain-English explanation.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
        <button type="button" className="btn btn-secondary" onClick={fillSafeSample}>
          <CheckCircle2 size={15} color="var(--low)" />
          Try Safe Stock Example
        </button>
        <button type="button" className="btn btn-secondary" onClick={fillScamSample}>
          <ShieldAlert size={15} color="var(--high)" />
          Try Suspicious Scam Offer Example
        </button>
      </div>

      <section className="card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="dashboard-two-col" style={{ marginBottom: 0 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="opp-name">
                Company or Platform Name *
              </label>
              <input
                id="opp-name"
                type="text"
                placeholder="e.g. Microsoft or Apex Crypto Pool"
                className={`form-input ${nameError ? 'is-invalid' : ''}`}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                onBlur={() => setTouchedName(true)}
                aria-invalid={Boolean(nameError)}
                required
              />
              {nameError && <span className="form-error">{nameError}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="opp-symbol">
                Ticker / Short Code (Optional)
              </label>
              <input
                id="opp-symbol"
                type="text"
                placeholder="e.g. MSFT"
                className="form-input"
                value={form.symbol}
                onChange={(e) => setForm({ ...form, symbol: e.target.value })}
              />
            </div>
          </div>

          <div className="dashboard-two-col" style={{ marginBottom: 0 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="opp-type">
                Investment Type
              </label>
              <select
                id="opp-type"
                className="form-select"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="Public Stock">Public Stock</option>
                <option value="Mutual Fund / ETF">Mutual Fund / ETF</option>
                <option value="Trading Platform">Trading Platform / App</option>
                <option value="High-Yield Investment Offer">High-Yield / Crypto Offer</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="opp-sector">
                Sector / Category
              </label>
              <input
                id="opp-sector"
                type="text"
                placeholder="e.g. Technology, Finance, Crypto"
                className="form-input"
                value={form.sector}
                onChange={(e) => setForm({ ...form, sector: e.target.value })}
              />
            </div>
          </div>

          <div className="dashboard-two-col" style={{ marginBottom: 0 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="opp-return">
                Promised or Expected Yearly Return (%)
              </label>
              <input
                id="opp-return"
                type="number"
                min="0"
                max="1000"
                className="form-input"
                value={form.promisedAnnualReturn}
                onChange={(e) => setForm({ ...form, promisedAnnualReturn: e.target.value })}
              />
              <span className="form-hint">
                Typical long-term stock returns are around 8%–15% per year.
              </span>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="opp-regulated">
                Is it registered with an official financial regulator (SEC, SEBI, etc.)?
              </label>
              <select
                id="opp-regulated"
                className="form-select"
                value={form.isRegulated}
                onChange={(e) => setForm({ ...form, isRegulated: e.target.value })}
              >
                <option value="yes">Yes — Confirmed regulated</option>
                <option value="unsure">Not sure / Cannot verify</option>
                <option value="no">No — Unregistered or offshore</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="opp-text">
              News Headline, Website Pitch, or Message Received (Optional)
            </label>
            <textarea
              id="opp-text"
              rows={4}
              className="form-textarea"
              placeholder="Paste any news summary, ad claim, or message (e.g., 'Guaranteed 15% monthly return via Telegram group')..."
              value={form.pitchOrNewsText}
              onChange={(e) => setForm({ ...form, pitchOrNewsText: e.target.value })}
            />
            <span className="form-hint">
              TradeGuard AI scans this text for news mood and common scam phrases.
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
            <button type="submit" className="btn btn-primary" disabled={analyzing}>
              {analyzing ? (
                <>
                  <Sparkles size={16} />
                  Running Safety & Scam Check...
                </>
              ) : (
                <>
                  <SearchCheck size={16} />
                  Run Safety Assessment
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
