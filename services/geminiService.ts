import { GoogleGenAI } from "@google/genai";
import { CalculationState, SimulationResult } from "../types";

const formatCurrency = (val: number) => 
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

export const getFinancialAdvice = async (
  inputs: CalculationState, 
  results: SimulationResult
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Atue como um consultor financeiro experiente para o mercado brasileiro.
      Analise a seguinte simulação de investimento:
      
      DADOS DE ENTRADA:
      - Aporte Inicial: ${formatCurrency(inputs.initialValue)}
      - Aporte Mensal: ${formatCurrency(inputs.monthlyValue)}
      - Taxa de Juros: ${inputs.interestRate}% ao ${inputs.rateType === 'yearly' ? 'ano' : 'mês'}
      - Período: ${inputs.period} ${inputs.periodType === 'years' ? 'anos' : 'meses'}

      RESULTADOS:
      - Total Investido do Bolso: ${formatCurrency(results.totalInvested)}
      - Total em Juros (Rentabilidade): ${formatCurrency(results.totalInterest)}
      - Montante Final: ${formatCurrency(results.grandTotal)}

      Forneça uma análise concisa (máximo 3 parágrafos) cobrindo:
      1. Se este é um retorno realista para o mercado atual (considere renda fixa no Brasil).
      2. O poder dos juros compostos neste cenário específico.
      3. Uma sugestão de onde alocar esse dinheiro (ex: Tesouro Direto, CDB, LCI/LCA) considerando o prazo.
      
      Responda em tom profissional e encorajador. Use formatação Markdown.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster simple analysis
      }
    });

    return response.text || "Não foi possível gerar uma análise no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Erro ao conectar com o consultor IA.");
  }
};