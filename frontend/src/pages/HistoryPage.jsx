import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ExternalLink, PlusCircle } from 'lucide-react';
import { analysisService } from '../services/analysisService';
import { RiskBadge } from '../components/RiskBadge';
import { ConfirmationModal } from '../components/ConfirmationModal';

export function HistoryPage() {
  const [items, setItems] = useState(() => analysisService.getAllInvestments());
  const [filter, setFilter] = useState('All');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const visible = items.filter((item) => filter === 'All' || item.riskLevel === filter);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    analysisService.deleteCustomAssessment(deleteTarget.id);
    setItems(analysisService.getAllInvestments());
    setDeleteTarget(null);
  };

  return (
    <main className="container page-section">
      <div className="dashboard-topbar">
        <div>
          <h1 style={{ fontSize: '1.65rem' }}>Saved Assessment History</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: 2 }}>
            Compare Safety Scores, scam likelihood, and news mood across every reviewed opportunity.
          </p>
        </div>

        <Link to="/analyze" className="btn btn-primary">
          <PlusCircle size={16} />
          New Assessment
        </Link>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        {['All', 'Low Risk', 'Medium Risk', 'High Risk'].map((level) => (
          <button
            key={level}
            type="button"
            className={`btn ${filter === level ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '7px 14px', fontSize: '0.84rem' }}
            onClick={() => setFilter(level)}
          >
            {level}
          </button>
        ))}
      </div>

      <section className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Investment / Platform</th>
                <th scope="col">Type</th>
                <th scope="col">Safety Score</th>
                <th scope="col">Risk Level</th>
                <th scope="col">Scam Risk</th>
                <th scope="col">News Mood</th>
                <th scope="col" style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{item.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <span className="mono">{item.symbol}</span> • {item.sector}
                      {item.isCustom && (
                        <span style={{ marginLeft: 6, color: 'var(--accent)', fontWeight: 600 }}>
                          (Custom Check)
                        </span>
                      )}
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{item.type}</td>
                  <td>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 700,
                        fontSize: '0.98rem',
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
                  </td>
                  <td>
                    <RiskBadge riskLevel={item.riskLevel} />
                  </td>
                  <td>
                    <span className="mono" style={{ fontWeight: 600 }}>
                      {item.scamDetection.scamScore}%
                    </span>
                  </td>
                  <td>{item.sentiment.label}</td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'inline-flex', gap: 8 }}>
                      <Link
                        to={`/dashboard?id=${item.id}`}
                        className="btn btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                      >
                        View Report
                        <ExternalLink size={13} />
                      </Link>
                      {item.isCustom && (
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete ${item.name}`}
                          title="Delete custom assessment"
                        >
                          <Trash2 size={15} color="var(--high)" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ConfirmationModal
        open={Boolean(deleteTarget)}
        title="Delete custom assessment?"
        message={`Remove "${deleteTarget?.name}" from your saved assessment history?`}
        confirmLabel="Delete"
        danger
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </main>
  );
}
