import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldAlert, ShieldCheck, DollarSign, Play, Square, PieChart as PieChartIcon, BarChart2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, ScatterChart, Scatter, ZAxis } from 'recharts';
import LiveTransactionFeed from './LiveTransactionFeed';

const COLORS = ['#10B981', '#EF4444']; // Safe, Fraud

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [isAutoSimulating, setIsAutoSimulating] = useState(false);

  // Derived Statistics
  const legitTxns = transactions.filter(t => !t.is_fraud);
  const fraudTxns = transactions.filter(t => t.is_fraud);
  
  const legitVolume = legitTxns.reduce((acc, t) => acc + t.amount, 0);
  const fraudVolume = fraudTxns.reduce((acc, t) => acc + t.amount, 0);
  
  // Data for Pie Chart (Count)
  const pieData = [
    { name: 'Legit', value: legitTxns.length },
    { name: 'Fraud', value: fraudTxns.length }
  ];

  // Data for Scatter (Amount vs Distance)
  const scatterLegit = legitTxns.map(t => ({ amount: t.amount, distance: t.distance_from_home, score: t.fraud_score }));
  const scatterFraud = fraudTxns.map(t => ({ amount: t.amount, distance: t.distance_from_home, score: t.fraud_score }));

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:5000/ws/live');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'NEW_TRANSACTION') {
        setTransactions(prev => [data.data, ...prev].slice(0, 100)); // Keep last 100
      }
    };
    return () => ws.close();
  }, []);

  useEffect(() => {
    let interval;
    if (isAutoSimulating) {
      interval = setInterval(() => triggerSimulation(), 1500);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isAutoSimulating]);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <header className="flex justify-between items-center mb-8 glass p-6 rounded-2xl border-l-4 border-l-blue-500">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Nexus AI Security
          </h1>
          <p className="text-gray-400 mt-1">Enterprise Fraud Analysis & Dataset Telemetry</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAutoSimulating(!isAutoSimulating)}
            className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all ${
              isAutoSimulating 
                ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.3)]' 
                : 'bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] text-white'
            }`}
          >
            {isAutoSimulating ? <><Square className="w-4 h-4" /> Halt Ingestion</> : <><Play className="w-4 h-4" /> Start Ingestion</>}
          </button>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={<ShieldCheck />} title="Verified Volume" value={`$${legitVolume.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} color="text-green-400" />
        <StatCard icon={<ShieldAlert />} title="Blocked Volume" value={`$${fraudVolume.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} color="text-red-400" />
        <StatCard icon={<Activity />} title="Total Transactions" value={transactions.length} color="text-blue-400" />
        <StatCard icon={<PieChartIcon />} title="Fraud Rate" value={transactions.length ? `${((fraudTxns.length / transactions.length) * 100).toFixed(1)}%` : '0%'} color="text-purple-400" />
      </div>

      {/* Advanced Analysis Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composition Chart */}
        <div className="glass p-6 col-span-1 flex flex-col items-center">
          <h2 className="text-lg font-semibold w-full text-left mb-2 flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-purple-400"/> Dataset Split
          </h2>
          <div className="h-64 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
              <span className="text-2xl font-bold">{transactions.length}</span>
              <span className="text-xs text-gray-500">TXNS</span>
            </div>
          </div>
        </div>

        {/* Scatter Plot (Distance vs Amount) */}
        <div className="glass p-6 col-span-2">
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-blue-400"/> AI Feature Analysis: Amount vs Location Distance
          </h2>
          <p className="text-xs text-gray-400 mb-4">Visualizing multi-dimensional clusters used by the XGBoost Engine to flag anomalies.</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
                <XAxis type="number" dataKey="amount" name="Amount ($)" tick={{fill: '#6b7280', fontSize: 12}} stroke="rgba(255,255,255,0.1)" />
                <YAxis type="number" dataKey="distance" name="Dist (km)" tick={{fill: '#6b7280', fontSize: 12}} stroke="rgba(255,255,255,0.1)" />
                <ZAxis type="number" dataKey="score" range={[50, 400]} />
                <Tooltip cursor={{strokeDasharray: '3 3'}} contentStyle={{ backgroundColor: '#0B0F19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Legend />
                <Scatter name="Legit" data={scatterLegit} fill="#10B981" opacity={0.6} />
                <Scatter name="Fraud" data={scatterFraud} fill="#EF4444" opacity={0.8} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Live Feed and Risk Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass p-6 lg:col-span-2 min-h-[400px]">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            Live Ingestion Stream
          </h2>
          <LiveTransactionFeed transactions={transactions.slice(0, 15)} />
        </div>

        <div className="space-y-6">
          <div className="glass p-6">
            <h2 className="text-xl font-semibold mb-4">Model Confidence Timeline</h2>
            <RiskTimeline transactions={transactions} />
          </div>
          
          <div className="glass p-6 bg-gradient-to-br from-surface to-surfaceHover border border-purple-500/30 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <ShieldCheck className="w-24 h-24 text-purple-500" />
            </div>
            <h3 className="font-semibold text-purple-400 mb-4">AI Engine Status</h3>
            <ul className="text-sm space-y-4 text-gray-300 relative z-10">
              <li className="flex justify-between items-center border-b border-border pb-2">
                <span>Active Model</span> 
                <span className="font-mono text-white bg-surface px-2 py-1 rounded">XGBoost-Ensemble</span>
              </li>
              <li className="flex justify-between items-center border-b border-border pb-2">
                <span>Latent Features</span> 
                <span className="font-mono text-white bg-surface px-2 py-1 rounded">28 PCA + 5 Context</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Inference Time</span> 
                <span className="font-mono text-green-400 bg-green-400/10 px-2 py-1 rounded">12 ms</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass p-6 flex items-center space-x-4 border-b-2 border-transparent hover:border-b-blue-500 transition-all">
      <div className={`p-3 rounded-lg bg-surface ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400 font-medium">{title}</p>
        <p className="text-2xl font-bold font-mono">{value}</p>
      </div>
    </motion.div>
  );
}

function RiskTimeline({ transactions }) {
  const chartData = [...transactions].reverse().slice(-15).map((txn, i) => ({
    time: i,
    risk: txn.fraud_score * 100
  }));

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="time" hide />
          <YAxis domain={[0, 100]} hide />
          <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Risk Score']} labelStyle={{display: 'none'}}/>
          <Area type="monotone" dataKey="risk" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorRisk)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function triggerSimulation() {
  const isFraud = Math.random() > 0.85;
  const payload = {
    sender_account_id: Math.floor(Math.random() * 1000) + 1,
    receiver_account_id: Math.floor(Math.random() * 1000) + 1,
    amount: isFraud ? Math.random() * 10000 + 5000 : Math.random() * 800 + 10,
    distance_from_home: isFraud ? Math.random() * 3000 + 1000 : Math.random() * 50,
    pin_entered: !isFraud
  };

  fetch('http://localhost:5000/transfer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).catch(err => console.error(err));
}
