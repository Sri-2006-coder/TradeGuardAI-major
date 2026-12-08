import { Newspaper, Smile, Meh, Frown } from 'lucide-react';

export function SentimentPanel({ sentiment }) {
  const { label, confidence, breakdown, headlines } = sentiment;

  const badgeClass =
    label === 'Positive'
      ? 'badge-low'
      : label === 'Neutral'
      ? 'badge-medium'
      : 'badge-high';

  const SentimentIcon = label === 'Positive' ? Smile : label === 'Neutral' ? Meh : Frown;

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <Newspaper size={18} color="var(--accent)" />
            News & Public Mood
          </h3>
          <p className="card-subtitle">
            What recent financial headlines and investor discussions are signaling
          </p>
        </div>
        <span className={`badge ${badgeClass}`}>
          <SentimentIcon size={14} />
          {label} ({confidence}% confidence)
        </span>
      </div>

      <div style={{ marginBottom: 18 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.82rem',
            marginBottom: 8,
            color: 'var(--text-secondary)',
          }}
        >
          <span>
            <strong style={{ color: 'var(--low)' }}>{breakdown.positive}%</strong> Positive
          </span>
          <span>
            <strong style={{ color: 'var(--medium)' }}>{breakdown.neutral}%</strong> Neutral
          </span>
          <span>
            <strong style={{ color: 'var(--high)' }}>{breakdown.negative}%</strong> Negative
          </span>
        </div>
        <div className="stacked-bar" role="img" aria-label={`Sentiment split: ${breakdown.positive}% positive, ${breakdown.neutral}% neutral, ${breakdown.negative}% negative`}>
          <div style={{ width: `${breakdown.positive}%`, background: '#059669' }} />
          <div style={{ width: `${breakdown.neutral}%`, background: '#d97706' }} />
          <div style={{ width: `${breakdown.negative}%`, background: '#dc2626' }} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {headlines.map((item, idx) => {
          const itemBadge =
            item.sentiment === 'Positive'
              ? 'badge-low'
              : item.sentiment === 'Neutral'
              ? 'badge-medium'
              : 'badge-high';

          return (
            <article
              key={idx}
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'var(--bg-subtle)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.35 }}>
                  {item.title}
                </div>
                <span className={`badge ${itemBadge}`}>{item.sentiment}</span>
              </div>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
                {item.takeaway}
              </p>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {item.source} • {item.time}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
