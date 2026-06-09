import type { CalculationResult } from '../types';
import { formatCurrency } from '../calculations';
import './Results.css';

interface Props {
  result: CalculationResult;
}

export function Results({ result }: Props) {
  const { roiPercent, paybackMonths, totalNetProfit } = result;

  return (
    <div className="results">
      <h2 className="results-title">Results</h2>
      <div className="results-grid">
        <div className={`result-card ${roiPercent >= 0 ? 'positive' : 'negative'}`}>
          <span className="result-label">ROI</span>
          <span className="result-value">
            {roiPercent >= 0 ? '+' : ''}
            {roiPercent.toLocaleString('en-US', {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
            %
          </span>
          <span className="result-sub">Return on Investment</span>
        </div>

        <div className="result-card neutral">
          <span className="result-label">Payback Period</span>
          <span className="result-value">
            {paybackMonths !== null ? (
              <>
                {paybackMonths.toLocaleString('en-US')}
                <span className="result-unit"> mo</span>
              </>
            ) : (
              <span className="result-na">N/A</span>
            )}
          </span>
          <span className="result-sub">
            {paybackMonths !== null
              ? 'Months to break even'
              : 'No break-even in period'}
          </span>
        </div>

        <div className={`result-card ${totalNetProfit >= 0 ? 'positive' : 'negative'} wide`}>
          <span className="result-label">Total Net Profit</span>
          <span className="result-value">
            {formatCurrency(totalNetProfit)}
          </span>
          <span className="result-sub">Profit after initial investment</span>
        </div>
      </div>
    </div>
  );
}
