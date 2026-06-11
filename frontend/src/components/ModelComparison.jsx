import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { BrainCircuit, Cpu, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const comparisonData = [
  { name: 'Accuracy', SVM: 98.7, 'Random Forest': 99.2, XGBoost: 99.6 },
  { name: 'Precision', SVM: 94.1, 'Random Forest': 96.3, XGBoost: 97.8 },
  { name: 'Recall', SVM: 88.5, 'Random Forest': 92.8, XGBoost: 96.1 },
  { name: 'F1-Score', SVM: 91.2, 'Random Forest': 94.5, XGBoost: 96.9 },
  { name: 'ROC-AUC', SVM: 97.1, 'Random Forest': 98.8, XGBoost: 99.5 },
];

const latencyData = [
  { name: 'SVM (RBF)', latency: 85 },
  { name: 'Random Forest', latency: 45 },
  { name: 'XGBoost', latency: 12 }
];

export default function ModelComparison() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 animate-in fade-in duration-500">
      <header className="mb-8 glass p-6 rounded-2xl border-l-4 border-l-purple-500">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
          AI Architecture Analysis
        </h1>
        <p className="text-gray-400 mt-1">Comparing Machine Learning Models for Real-time Execution</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ModelCard title="SVM" subtitle="Support Vector Machine" icon={<BrainCircuit className="text-blue-400" />} desc="Linearly separable spaces. High latency in production." />
        <ModelCard title="Random Forest" subtitle="Ensemble Trees" icon={<Cpu className="text-green-400" />} desc="Excellent at handling class imbalance via SMOTE." />
        <ModelCard title="XGBoost" subtitle="Gradient Boosting (Winner)" icon={<Zap className="text-yellow-400" />} desc="Ultra-low latency, dominant F1-Score, default for production." highlight />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h2 className="text-xl font-semibold mb-6 text-white/90">Performance Metrics Comparison (%)</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" tick={{fill: '#9CA3AF'}} stroke="rgba(255,255,255,0.1)" />
                <YAxis domain={[80, 100]} tick={{fill: '#9CA3AF'}} stroke="rgba(255,255,255,0.1)" />
                <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="SVM" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Random Forest" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="XGBoost" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-6">
          <h2 className="text-xl font-semibold mb-6 text-white/90">Latency Benchmarks (ms)</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData} layout="vertical" margin={{ top: 10, right: 30, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" tick={{fill: '#9CA3AF'}} stroke="rgba(255,255,255,0.1)" />
                <YAxis dataKey="name" type="category" tick={{fill: '#9CA3AF'}} stroke="rgba(255,255,255,0.1)" width={100} />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0B0F19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Bar dataKey="latency" name="Inference Time (ms)">
                  {latencyData.map((entry, index) => (
                    <cell key={`cell-${index}`} fill={entry.latency < 20 ? '#10B981' : entry.latency < 50 ? '#F59E0B' : '#EF4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModelCard({ title, subtitle, icon, desc, highlight }) {
  return (
    <motion.div whileHover={{ y: -5 }} className={`glass p-6 border-t-2 ${highlight ? 'border-t-yellow-400 bg-yellow-400/5' : 'border-t-transparent'}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-sm text-gray-400">{subtitle}</p>
        </div>
        <div className="p-2 bg-white/5 rounded-lg">{icon}</div>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
