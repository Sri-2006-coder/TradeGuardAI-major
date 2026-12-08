import { INITIAL_INVESTMENTS } from '../data/mockInvestments';

const HISTORY_KEY = 'tradeguard_analysis_history_v1';

const SCAM_KEYWORDS = [
  'guaranteed',
  '100% safe',
  'zero risk',
  'risk free',
  'risk-free',
  'double your money',
  'monthly profit',
  'daily profit',
  'weekly profit',
  'telegram',
  'whatsapp group',
  'withdrawal fee',
  'unlock fee',
  'vip signal',
  'bot never loses',
  'secret loophole',
  'referral bonus',
];

const NEGATIVE_KEYWORDS = [
  'fraud',
  'scam',
  'frozen',
  'delay',
  'lawsuit',
  'warning',
  'unregistered',
  'penalty',
  'loss',
  'crash',
  'collapse',
  'ponzi',
  'blacklisted',
];

const POSITIVE_KEYWORDS = [
  'audited',
  'regulated',
  'dividend',
  'profit',
  'growth',
  'sec',
  'sebi',
  'nse',
  'nasdaq',
  'transparent',
  'established',
  'revenue',
];

export const analysisService = {
  getAllInvestments() {
    const custom = this.getCustomAssessments();
    return [...custom, ...INITIAL_INVESTMENTS];
  },

  getCustomAssessments() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveCustomAssessment(item) {
    const existing = this.getCustomAssessments().filter((x) => x.id !== item.id);
    const updated = [item, ...existing];
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return item;
  },

  deleteCustomAssessment(id) {
    const updated = this.getCustomAssessments().filter((x) => x.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  },

  async runCustomAssessment({
    name,
    symbol,
    sector,
    type,
    promisedAnnualReturn,
    isRegulated,
    pitchOrNewsText,
  }) {
    await new Promise((r) => setTimeout(r, 900));

    const text = (pitchOrNewsText || '').toLowerCase();
    const annualReturn = Number(promisedAnnualReturn) || 0;

    const matchedScamTerms = SCAM_KEYWORDS.filter((kw) => text.includes(kw));
    const matchedNegTerms = NEGATIVE_KEYWORDS.filter((kw) => text.includes(kw));
    const matchedPosTerms = POSITIVE_KEYWORDS.filter((kw) => text.includes(kw));

    let score = 68;
    const explainability = [];
    const redFlags = [];

    if (isRegulated === 'yes') {
      score += 18;
      explainability.push({
        factor: 'Verified Regulatory Oversight',
        impact: 18,
        direction: 'positive',
        explanation: 'Registered investments follow strict reporting rules that protect investors.',
      });
    } else if (isRegulated === 'unsure') {
      score -= 14;
      explainability.push({
        factor: 'Unconfirmed Regulatory License',
        impact: -14,
        direction: 'negative',
        explanation: 'Could not confirm whether this opportunity is monitored by a financial authority.',
      });
      redFlags.push({
        title: 'Registration Not Confirmed',
        severity: 'Medium',
        plainExplanation: 'Before investing, confirm the company on SEC, SEBI, or your local regulator registry.',
      });
    } else {
      score -= 30;
      explainability.push({
        factor: 'Unregulated / Unlicensed Entity',
        impact: -30,
        direction: 'negative',
        explanation: 'Unlicensed platforms offer little to no legal protection if funds disappear.',
      });
      redFlags.push({
        title: 'No Financial Regulator License',
        severity: 'Critical',
        plainExplanation: 'This offer operates outside standard investor protection rules.',
      });
    }

    if (annualReturn > 30) {
      const penalty = annualReturn > 80 ? 34 : 22;
      score -= penalty;
      explainability.push({
        factor: `Unrealistic Return Promise (${annualReturn}% / yr)`,
        impact: -penalty,
        direction: 'negative',
        explanation: 'Promising returns far above normal market averages is one of the strongest scam signals.',
      });
      redFlags.push({
        title: `Abnormally High Return Claim (${annualReturn}%/yr)`,
        severity: 'Critical',
        plainExplanation: 'Even top global funds rarely sustain over 20% annually without major risk.',
      });
    } else if (annualReturn > 15) {
      score -= 8;
      explainability.push({
        factor: `Elevated Return Target (${annualReturn}% / yr)`,
        impact: -8,
        direction: 'negative',
        explanation: 'Higher target returns usually come with noticeably bigger price swings.',
      });
    } else if (annualReturn > 0) {
      score += 8;
      explainability.push({
        factor: `Realistic Return Expectation (${annualReturn}% / yr)`,
        impact: 8,
        direction: 'positive',
        explanation: 'Target return falls within typical historical market ranges.',
      });
    }

    if (matchedScamTerms.length > 0) {
      const penalty = Math.min(30, matchedScamTerms.length * 12);
      score -= penalty;
      explainability.push({
        factor: 'High-Pressure or "Guaranteed" Language',
        impact: -penalty,
        direction: 'negative',
        explanation: `Detected suspicious phrases (${matchedScamTerms.slice(0, 3).join(', ')}) commonly used in investment scams.`,
      });
      redFlags.push({
        title: 'Suspicious Marketing Phrases Detected',
        severity: 'High',
        plainExplanation: `Found warning terms: "${matchedScamTerms.slice(0, 3).join('", "')}". Legitimate investments never guarantee profits.`,
      });
    }

    let sentimentLabel = 'Neutral';
    let posPct = 34;
    let neuPct = 44;
    let negPct = 22;

    if (matchedScamTerms.length > 0 || matchedNegTerms.length > matchedPosTerms.length) {
      sentimentLabel = 'Negative';
      negPct = Math.min(82, 48 + (matchedScamTerms.length + matchedNegTerms.length) * 10);
      posPct = 12;
      neuPct = 100 - negPct - posPct;
      score -= 10;
      explainability.push({
        factor: 'Negative News & Text Mood',
        impact: -10,
        direction: 'negative',
        explanation: 'Provided news or pitch text carries cautionary or red-flag signals.',
      });
    } else if (matchedPosTerms.length > 0) {
      sentimentLabel = 'Positive';
      posPct = Math.min(78, 45 + matchedPosTerms.length * 10);
      negPct = 12;
      neuPct = 100 - posPct - negPct;
      score += 8;
      explainability.push({
        factor: 'Healthy Financial Text Signals',
        impact: 8,
        direction: 'positive',
        explanation: 'Text references transparent reporting, steady earnings, or regulated oversight.',
      });
    }

    const finalScore = Math.max(5, Math.min(96, Math.round(score)));
    const riskLevel =
      finalScore >= 70 ? 'Low Risk' : finalScore >= 40 ? 'Medium Risk' : 'High Risk';
    const isSuspicious = finalScore < 40 || redFlags.some((f) => f.severity === 'Critical');
    const scamScore = Math.max(4, Math.min(95, 100 - finalScore));

    const recommendations =
      riskLevel === 'High Risk'
        ? [
            {
              title: 'Do not deposit money yet',
              detail: 'Multiple scam or high-risk indicators appeared in this check. Avoid transferring funds.',
              priority: 'danger',
            },
            {
              title: 'Verify official registration independently',
              detail: 'Search the company name directly on SEC EDGAR, SEBI, or your local regulator website.',
              priority: 'danger',
            },
          ]
        : riskLevel === 'Medium Risk'
        ? [
            {
              title: 'Proceed with caution',
              detail: 'Verify missing financial details and avoid committing money you cannot afford to risk.',
              priority: 'caution',
            },
            {
              title: 'Compare against safer benchmarks',
              detail: 'Check whether regulated index funds or blue-chip options suit your goal better.',
              priority: 'neutral',
            },
          ]
        : [
            {
              title: 'Looks fundamentally sound',
              detail: 'No major scam signs found based on your inputs. Continue monitoring quarterly updates.',
              priority: 'positive',
            },
            {
              title: 'Keep your portfolio diversified',
              detail: 'Even lower-risk opportunities perform best as part of a balanced mix of investments.',
              priority: 'neutral',
            },
          ];

    const verdictSummary =
      riskLevel === 'High Risk'
        ? 'High-risk profile with potential scam warning signs. Avoid investing until every red flag is cleared.'
        : riskLevel === 'Medium Risk'
        ? 'Mixed risk signals. Some factors look acceptable, but missing verification or high return targets add uncertainty.'
        : 'Low-risk assessment with healthy oversight and realistic expectations. No scam indicators triggered.';

    const basePrice = 100;
    const trendSeries = Array.from({ length: 8 }, (_, idx) => {
      const drift = riskLevel === 'High Risk' ? (idx < 5 ? idx * 14 : -idx * 8) : idx * 3;
      return {
        date: `Period ${idx + 1}`,
        price: Math.max(20, Math.round(basePrice + drift)),
        riskIndex: Math.min(95, Math.max(10, 100 - finalScore + (idx % 3) * 2)),
      };
    });

    const assessment = {
      id: `custom_${Date.now()}`,
      isCustom: true,
      analyzedAt: new Date().toISOString(),
      symbol: (symbol || name.slice(0, 5)).toUpperCase().replace(/\s+/g, ''),
      name: name.trim(),
      sector: sector || 'General Investment',
      type: type || 'Custom Opportunity',
      safetyScore: finalScore,
      riskLevel,
      verdictSummary,
      marketData: {
        price: 100,
        currency: '$',
        changePercent: riskLevel === 'High Risk' ? 18.4 : 1.2,
        volume: isRegulated === 'yes' ? 'Verified Exchange' : 'Unverified',
        marketCap: 'Custom Input',
        volatility: riskLevel === 'High Risk' ? 'Extreme' : riskLevel === 'Medium Risk' ? 'Moderate' : 'Low',
        trendSeries,
      },
      companyData: {
        revenueGrowth: annualReturn ? `${annualReturn}% Target` : 'Not Provided',
        debtToEquity: 'Not Provided',
        peRatio: 'Custom',
        regulatoryStatus:
          isRegulated === 'yes'
            ? 'Verified by User'
            : isRegulated === 'unsure'
            ? 'Needs Verification'
            : 'Unregulated',
        yearsOperating: 'Custom Check',
      },
      scamDetection: {
        isSuspicious,
        scamScore,
        redFlags,
        safetyChecks: [
          { label: 'Verified financial regulator registration', passed: isRegulated === 'yes' },
          { label: 'Realistic return promise (under 30%/yr)', passed: annualReturn <= 30 },
          { label: 'No "guaranteed profit" or hype phrases', passed: matchedScamTerms.length === 0 },
          { label: 'Neutral or positive text sentiment', passed: sentimentLabel !== 'Negative' },
        ],
      },
      sentiment: {
        label: sentimentLabel,
        confidence: 76,
        breakdown: { positive: posPct, neutral: neuPct, negative: negPct },
        headlines: [
          {
            title: pitchOrNewsText
              ? pitchOrNewsText.slice(0, 110) + (pitchOrNewsText.length > 110 ? '...' : '')
              : `Custom safety evaluation submitted for ${name.trim()}`,
            source: 'User Submission',
            time: 'Just now',
            sentiment: sentimentLabel,
            takeaway:
              sentimentLabel === 'Negative'
                ? 'Language contains caution or scam-related triggers.'
                : sentimentLabel === 'Positive'
                ? 'Provided summary emphasizes regulated and transparent details.'
                : 'Neutral tone; gather independent news before deciding.',
          },
        ],
      },
      explainability,
      recommendations,
    };

    return this.saveCustomAssessment(assessment);
  },
};
