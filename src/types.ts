export type Period = 12 | 24 | 36;

export interface FormValues {
  initialInvestment: number;
  monthlyRevenue: number;
  monthlyCosts: number;
  period: Period;
}

export interface CalculationResult {
  roiPercent: number;
  paybackMonths: number | null; // null = never breaks even in period
  totalNetProfit: number;
  cashFlowData: CashFlowPoint[];
}

export interface CashFlowPoint {
  month: number;
  cumulative: number;
}
