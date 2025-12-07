import React, { useState } from 'react';
import { Eraser, TrendingUp, ChevronDown, Bot, Loader2 } from 'lucide-react';
import InputGroup from './components/InputGroup';
import ResultsChart from './components/ResultsChart';
import { CalculationState, SimulationResult, AIAnalysis } from './types';
import { calculateCompoundInterest, formatCurrency } from './utils/calculations';
import { getFinancialAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<CalculationState>({
    initialValue: 1000,
    monthlyValue: 500,
    interestRate: 10,
    rateType: 'yearly',
    period: 10,
    periodType: 'years'
  });

  const [result, setResult] = useState<SimulationResult | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis>({
    advice: '',
    loading: false,
    error: null
  });

  const handleInputChange = (field: keyof CalculationState, value: any) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const handleCalculate = () => {
    const res = calculateCompoundInterest(inputs);
    setResult(res);
    // Reset AI advice when new calculation happens
    setAiAnalysis({ advice: '', loading: false, error: null });
  };

  const handleClear = () => {
    setInputs({
      initialValue: 0,
      monthlyValue: 0,
      interestRate: 0,
      rateType: 'yearly',
      period: 1,
      periodType: 'years'
    });
    setResult(null);
    setAiAnalysis({ advice: '', loading: false, error: null });
  };

  const handleAskAI = async () => {
    if (!result) return;
    
    setAiAnalysis({ advice: '', loading: true, error: null });
    try {
      const advice = await getFinancialAdvice(inputs, result);
      setAiAnalysis({ advice, loading: false, error: null });
    } catch (err) {
      setAiAnalysis({ 
        advice: '', 
        loading: false, 
        error: 'Não foi possível obter a análise da IA no momento.' 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-800">
      {/* Header Bar matching visual style */}
      <div className="w-full bg-[#8b0000] h-20 shadow-md flex items-center px-4 md:px-10 mb-8">
        <div className="flex items-center gap-2 text-white">
           <TrendingUp className="w-8 h-8" />
           <span className="text-2xl font-bold tracking-tight">iSardinha</span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 pb-20">
        
        {/* Calculator Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8">
          <h1 className="text-2xl font-bold text-[#8b0000] mb-8">Simulador de Juros Compostos</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Initial Value */}
            <InputGroup
              label="Valor inicial"
              prefix="R$"
              value={inputs.initialValue}
              onChange={(val) => handleInputChange('initialValue', Number(val))}
              type="number"
            />

            {/* Monthly Value */}
            <InputGroup
              label="Valor mensal"
              prefix="R$"
              value={inputs.monthlyValue}
              onChange={(val) => handleInputChange('monthlyValue', Number(val))}
              type="number"
            />

            {/* Interest Rate */}
            <InputGroup
              label="Taxa de juros"
              prefix="%"
              value={inputs.interestRate}
              onChange={(val) => handleInputChange('interestRate', Number(val))}
              type="number"
              step="0.01"
              suffix={
                <div className="relative group h-full">
                  <select
                    className="appearance-none bg-transparent h-full pl-4 pr-8 outline-none text-gray-700 cursor-pointer font-medium hover:bg-gray-50"
                    value={inputs.rateType}
                    onChange={(e) => handleInputChange('rateType', e.target.value)}
                  >
                    <option value="yearly">anual</option>
                    <option value="monthly">mensal</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              }
            />

            {/* Period */}
            <InputGroup
              label="Período"
              value={inputs.period}
              onChange={(val) => handleInputChange('period', Number(val))}
              type="number"
              suffix={
                <div className="relative group h-full">
                  <select
                    className="appearance-none bg-transparent h-full pl-4 pr-8 outline-none text-gray-700 cursor-pointer font-medium hover:bg-gray-50"
                    value={inputs.periodType}
                    onChange={(e) => handleInputChange('periodType', e.target.value)}
                  >
                    <option value="years">ano(s)</option>
                    <option value="months">meses</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              }
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row items-center justify-between mt-10 gap-4">
            <button
              onClick={handleCalculate}
              className="w-full md:w-auto bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-semibold py-3 px-8 rounded transition-colors shadow-sm active:transform active:scale-95"
            >
              Calcular
            </button>

            <div className="flex items-center gap-6">
              <button className="text-[#991b1b] hover:text-[#7f1d1d] font-medium text-sm hidden md:block">
                Simular retiradas mensais
              </button>
              <button 
                onClick={handleClear}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm flex items-center gap-1"
              >
                <Eraser className="w-4 h-4" /> Limpar
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Stats Cards */}
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-gray-400">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Valor Total Investido</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{formatCurrency(result.totalInvested)}</p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-green-500">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Total em Juros</p>
                <p className="text-2xl font-bold text-green-600 mt-1">+{formatCurrency(result.totalInterest)}</p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#991b1b]">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Valor Total Final</p>
                <p className="text-3xl font-bold text-[#991b1b] mt-1">{formatCurrency(result.grandTotal)}</p>
              </div>

              {/* AI Button */}
              <div className="mt-6">
                <button
                  onClick={handleAskAI}
                  disabled={aiAnalysis.loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-70 shadow-md"
                >
                  {aiAnalysis.loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Bot className="w-5 h-5" />
                  )}
                  {aiAnalysis.loading ? 'Analisando...' : 'Análise do Especialista IA'}
                </button>
              </div>
            </div>

            {/* Chart */}
            <div className="lg:col-span-2">
              <ResultsChart data={result.monthlyBreakdown} />
            </div>

            {/* AI Analysis Result */}
            {aiAnalysis.advice && (
              <div className="lg:col-span-3 bg-indigo-50 border border-indigo-100 rounded-lg p-6 mt-2 relative">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-violet-500 rounded-t-lg"></div>
                 <h3 className="text-indigo-900 font-bold text-lg mb-2 flex items-center gap-2">
                    <Bot className="w-5 h-5" />
                    Insights do Consultor
                 </h3>
                 <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                   {aiAnalysis.advice}
                 </div>
              </div>
            )}
            
            {aiAnalysis.error && (
               <div className="lg:col-span-3 bg-red-50 border border-red-100 text-red-700 p-4 rounded-lg">
                  {aiAnalysis.error}
               </div>
            )}

          </div>
        )}

      </main>
    </div>
  );
};

export default App;