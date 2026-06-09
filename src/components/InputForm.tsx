import type { FormValues, Period } from '../types';
import './InputForm.css';

interface Props {
  values: FormValues;
  onChange: (values: FormValues) => void;
}

const PERIODS: Period[] = [12, 24, 36];

export function InputForm({ values, onChange }: Props) {
  const handleNumber = (field: keyof Omit<FormValues, 'period'>) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/,/g, '');
      const num = parseFloat(raw);
      onChange({ ...values, [field]: isNaN(num) ? 0 : num });
    };

  const handlePeriod = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...values, period: parseInt(e.target.value) as Period });
  };

  return (
    <form className="input-form" onSubmit={(e) => e.preventDefault()}>
      <h2 className="form-title">Investment Parameters</h2>

      <div className="form-group">
        <label htmlFor="initialInvestment">Initial Investment</label>
        <div className="input-wrapper">
          <span className="input-prefix">$</span>
          <input
            id="initialInvestment"
            type="number"
            min="0"
            step="1000"
            value={values.initialInvestment}
            onChange={handleNumber('initialInvestment')}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="monthlyRevenue">Monthly Revenue</label>
        <div className="input-wrapper">
          <span className="input-prefix">$</span>
          <input
            id="monthlyRevenue"
            type="number"
            min="0"
            step="500"
            value={values.monthlyRevenue}
            onChange={handleNumber('monthlyRevenue')}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="monthlyCosts">Monthly Costs</label>
        <div className="input-wrapper">
          <span className="input-prefix">$</span>
          <input
            id="monthlyCosts"
            type="number"
            min="0"
            step="500"
            value={values.monthlyCosts}
            onChange={handleNumber('monthlyCosts')}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="period">Calculation Period</label>
        <select id="period" value={values.period} onChange={handlePeriod}>
          {PERIODS.map((p) => (
            <option key={p} value={p}>
              {p} months
            </option>
          ))}
        </select>
      </div>

      <div className="monthly-net">
        <span>Monthly Net Cash Flow:</span>
        <span
          className={
            values.monthlyRevenue - values.monthlyCosts >= 0
              ? 'positive'
              : 'negative'
          }
        >
          ${(values.monthlyRevenue - values.monthlyCosts).toLocaleString(
            'en-US'
          )}
          /mo
        </span>
      </div>
    </form>
  );
}
