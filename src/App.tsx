import { useState, useMemo } from 'react';
import { InputForm } from './components/InputForm';
import { Results } from './components/Results';
import { CashFlowChart } from './components/CashFlowChart';
import { calculate } from './calculations';
import { usePdfExport } from './hooks/usePdfExport';
import type { FormValues } from './types';
import './App.css';

const DEFAULT_VALUES: FormValues = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

function App() {
  const [values, setValues] = useState<FormValues>(DEFAULT_VALUES);
  const result = useMemo(() => calculate(values), [values]);
  const { exportPdf, exporting } = usePdfExport('roi-calculator-report.pdf');

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner header-inner--flex">
          <div>
            <h1 className="app-title">ROI Calculator</h1>
            <p className="app-subtitle">
              Estimate your return on investment and break-even timeline
            </p>
          </div>
          <button
            className="pdf-btn"
            onClick={() => exportPdf('roi-printable')}
            disabled={exporting}
          >
            {exporting ? (
              <>
                <span className="pdf-spinner" /> Generating…
              </>
            ) : (
              <>
                <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download PDF
              </>
            )}
          </button>
        </div>
      </header>

      <main className="app-main">
        <div id="roi-printable" className="layout">
          <aside className="layout-left">
            <InputForm values={values} onChange={setValues} />
          </aside>

          <section className="layout-right">
            <Results result={result} />
            <CashFlowChart data={result.cashFlowData} period={values.period} />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>Results are estimates based on constant monthly figures.</p>
      </footer>
    </div>
  );
}

export default App;
