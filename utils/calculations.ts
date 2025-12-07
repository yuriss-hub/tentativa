import { CalculationState, SimulationResult } from "../types";

export const calculateCompoundInterest = (data: CalculationState): SimulationResult => {
  let { initialValue, monthlyValue, interestRate, rateType, period, periodType } = data;

  // Normalize to monthly
  let monthlyRate = 0;
  if (rateType === 'yearly') {
    // Convert yearly effective rate to monthly effective rate
    // Formula: (1 + annual_rate)^(1/12) - 1
    monthlyRate = Math.pow(1 + interestRate / 100, 1 / 12) - 1;
  } else {
    monthlyRate = interestRate / 100;
  }

  let totalMonths = periodType === 'years' ? period * 12 : period;

  let currentTotal = initialValue;
  let totalInvested = initialValue;
  const breakdown = [];

  // Add initial point (month 0)
  breakdown.push({
    month: 0,
    invested: initialValue,
    interest: 0,
    total: initialValue
  });

  for (let i = 1; i <= totalMonths; i++) {
    const interestGained = currentTotal * monthlyRate;
    currentTotal += interestGained + monthlyValue;
    totalInvested += monthlyValue;

    breakdown.push({
      month: i,
      invested: totalInvested,
      interest: currentTotal - totalInvested,
      total: currentTotal
    });
  }

  return {
    totalInvested,
    totalInterest: currentTotal - totalInvested,
    grandTotal: currentTotal,
    monthlyBreakdown: breakdown
  };
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};