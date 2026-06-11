import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function RiskMetrics({ transactions }) {
  // Aggregate data for chart (last 20 transactions)
  const chartData = [...transactions].reverse().slice(-20).map((txn, i) => ({
    time: i,
    risk: txn.fraud_score * 100
  }));

  return (
    <div>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="time" hide />
            <YAxis domain={[0, 100]} hide />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#EF4444' }}
              labelStyle={{ display: 'none' }}
              formatter={(value) => [`${value.toFixed(1)}%`, 'Risk Score']}
            />
            <Area type="monotone" dataKey="risk" stroke="#EF4444" fillOpacity={1} fill="url(#colorRisk)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-gray-400">Current AI Engine: <span className="text-white font-mono">XGBoost Ensemble</span></span>
        <span className="text-gray-400">Latency: <span className="text-green-400 font-mono">12ms</span></span>
      </div>
    </div>
  );
}
