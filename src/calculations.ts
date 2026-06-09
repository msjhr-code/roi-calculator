import type { FormValues, CalculationResult, CashFlowPoint } from './types';

export function calculate(values: FormValues): CalculationResult {
  const { initialInvestment, monthlyRevenue, monthlyCosts, period } = values;
  const monthlyNetCashFlow = monthlyRevenue - monthlyCosts;

  // Build month-by-month cumulative cash flow starting from -initialInvestment
  const cashFlowData: CashFlowPoint[] = [];
  for (let month = 0; month <= period; month++) {
    const cumulative = -initialInvestment + monthlyNetCashFlow * month;
    cashFlowData.push({ month, cumulative });
  }

  // Total net profit at end of period
  const totalNetProfit = monthlyNetCashFlow * period - initialInvestment;

  // ROI % = (total net profit / initial investment) * 100
  const roiPercent =
    initialInvestment !== 0 ? (totalNetProfit / initialInvestment) * 100 : 0;

  // Payback period: first month cumulative >= 0
  let paybackMonths: number | null = null;
  if (monthlyNetCashFlow > 0) {
    const exact = initialInvestment / monthlyNetCashFlow;
    if (exact <= period) {
      paybackMonths = Math.ceil(exact);
    }
  }

  return { roiPercent, paybackMonths, totalNetProfit, cashFlowData };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}
