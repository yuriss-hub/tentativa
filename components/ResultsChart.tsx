import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency } from '../utils/calculations';

interface ResultsChartProps {
  data: Array<{
    month: number;
    invested: number;
    total: number;
  }>;
}

const ResultsChart: React.FC<ResultsChartProps> = ({ data }) => {
  // Sample down data if too large for performance
  const displayData = data.length > 50 
    ? data.filter((_, index) => index % Math.ceil(data.length / 50) === 0 || index === data.length - 1)
    : data;

  return (
    <div className="h-[350px] w-full bg-white p-4 rounded-lg border border-gray-100 shadow-sm mt-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Evolução do Patrimônio</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={displayData}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
          <XAxis 
            dataKey="month" 
            tickFormatter={(val) => `${val}m`} 
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
          />
          <YAxis 
            tickFormatter={(val) => new Intl.NumberFormat('pt-BR', { notation: "compact", compactDisplay: "short" }).format(val)}
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend verticalAlign="top" height={36}/>
          <Area 
            type="monotone" 
            dataKey="total" 
            name="Total Acumulado"
            stackId="1" 
            stroke="#991b1b" 
            fill="#991b1b" 
            fillOpacity={0.8}
          />
          <Area 
            type="monotone" 
            dataKey="invested" 
            name="Valor Investido"
            stackId="2" 
            stroke="#4b5563" 
            fill="#e5e7eb" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResultsChart;