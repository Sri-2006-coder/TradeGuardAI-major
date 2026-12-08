import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

export function MarketTrendChart({ investment }) {
  const { marketData, riskLevel } = investment;
  const stroke =
    riskLevel === 'Low Risk'
      ? '#059669'
      : riskLevel === 'Medium Risk'
      ? '#d97706'
      : '#dc2626';

  const gradientId = `priceGrad-${investment.id}`;

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <TrendingUp size={18} color="var(--accent)" />
            Price & Stability Trend
          </h3>
          <p className="card-subtitle">
            Recent movement pattern ({marketData.volatility} price volatility)
          </p>
        </div>
        <span className="badge badge-neutral">{investment.type}</span>
      </div>

      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={marketData.trendSeries} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={stroke} stopOpacity={0.28} />
                <stop offset="95%" stopColor={stroke} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={52}
              tickFormatter={(v) => `${marketData.currency}${v}`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const point = payload[0].payload;
                return (
                  <div
                    style={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      padding: '8px 12px',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{label}</div>
                    <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                      {marketData.currency}
                      {point.price}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Risk Index: <span className="mono">{point.riskIndex}/100</span>
                    </div>
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={stroke}
              strokeWidth={2.5}
              fill={`url(#${gradientId})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
