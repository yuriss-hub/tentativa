export interface CalculationState {
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  rateType: 'yearly' | 'monthly';
  period: number;
  periodType: 'years' | 'months';
}

export interface SimulationResult {
  totalInvested: number;
  totalInterest: number;
  grandTotal: number;
  monthlyBreakdown: Array<{
    month: number;
    invested: number;
    interest: number;
    total: number;
  }>;
}

export interface AIAnalysis {
  advice: string;
  loading: boolean;
  error: string | null;
}
