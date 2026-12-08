import { ShieldCheck, AlertTriangle, ShieldAlert } from 'lucide-react';

export function RiskBadge({ riskLevel }) {
  if (riskLevel === 'Low Risk') {
    return (
      <span className="badge badge-low">
        <ShieldCheck size={14} aria-hidden="true" />
        Low Risk
      </span>
    );
  }

  if (riskLevel === 'Medium Risk') {
    return (
      <span className="badge badge-medium">
        <AlertTriangle size={14} aria-hidden="true" />
        Medium Risk
      </span>
    );
  }

  return (
    <span className="badge badge-high">
      <ShieldAlert size={14} aria-hidden="true" />
      High Risk
    </span>
  );
}
