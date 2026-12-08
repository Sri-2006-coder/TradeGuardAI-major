import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  Cell,
} from 'recharts';
import { Lightbulb, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function ExplainabilityChart({ factors }) {
  const chartData = factors.map((item) => ({
    name: item.factor.length > 26 ? `${item.factor.slice(0, 24)}…` : item.factor,
    fullFactor: item.factor,
    impact: item.impact,
    explanation: item.explanation,
  }));

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <Lightbulb size={18} color="var(--accent)" />
            Why Did It Get This Score?
          </h3>
          <p className="card-subtitle">
            Key factors pushing the safety score higher (green) or adding risk (red)
          </p>
        </div>
        <span className="badge badge-neutral">Clear AI Breakdown</span>
      </div>

      <div style={{ width: '100%', height: Math.max(200, factors.length * 46) }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 4, right: 24, left: 10, bottom: 4 }}
          >
            <XAxis
              type="number"
              domain={[-45, 35]}
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={{ stroke: 'var(--border)' }}
              tickLine={false}
              tickFormatter={(v) => (v > 0 ? `+${v}` : `${v}`)}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={185}
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <ReferenceLine x={0} stroke="var(--border-strong)" strokeWidth={1.5} />
            <Tooltip
              cursor={{ fill: 'var(--bg-subtle)', opacity: 0.6 }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload;
                return (
                  <div
                    style={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      padding: '10px 12px',
                      boxShadow: 'var(--shadow-md)',
                      maxWidth: 280,
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.86rem', marginBottom: 4 }}>
                      {d.fullFactor}
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: d.impact >= 0 ? 'var(--low)' : 'var(--high)',
                        marginBottom: 4,
                      }}
                    >
                      {d.impact >= 0 ? `+${d.impact} safety pts` : `${d.impact} safety pts`}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {d.explanation}
                    </div>
                  </div>
                );
              }}
            />
            <Bar dataKey="impact" radius={[6, 6, 6, 6]} barSize={20}>
              {chartData.map((entry, idx) => (
                <Cell
                  key={`cell-${idx}`}
                  fill={entry.impact >= 0 ? '#059669' : '#dc2626'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
        {factors.map((item, idx) => {
          const isPositive = item.impact >= 0;
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span
                  style={{
                    marginTop: 2,
                    color: isPositive ? 'var(--low)' : 'var(--high)',
                    flexShrink: 0,
                  }}
                >
                  {isPositive ? <ArrowUpRight size={17} /> : <ArrowDownRight size={17} />}
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.factor}</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    {item.explanation}
                  </div>
                </div>
              </div>
              <span
                className="mono"
                style={{
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  color: isPositive ? 'var(--low)' : 'var(--high)',
                  whiteSpace: 'nowrap',
                }}
              >
                {isPositive ? `+${item.impact} pts` : `${item.impact} pts`}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
