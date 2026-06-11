import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function LiveTransactionFeed({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400">
        <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p>Waiting for transactions...</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-gray-400 text-sm border-b border-border">
            <th className="pb-3 font-medium">TXN ID</th>
            <th className="pb-3 font-medium">Amount</th>
            <th className="pb-3 font-medium">Risk Score</th>
            <th className="pb-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border relative">
          <AnimatePresence>
            {transactions.map((txn, idx) => (
              <motion.tr 
                key={txn.txn_id + idx}
                initial={{ opacity: 0, x: -20, backgroundColor: txn.is_fraud ? 'rgba(239, 68, 68, 0.2)' : 'transparent' }}
                animate={{ opacity: 1, x: 0, backgroundColor: 'transparent' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className={`group ${txn.is_fraud ? 'text-red-300' : 'text-gray-200'} hover:bg-surfaceHover transition-colors`}
              >
                <td className="py-3 font-mono text-sm">{txn.txn_id}</td>
                <td className="py-3 font-medium">${txn.amount.toFixed(2)}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-surface rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${txn.is_fraud ? 'bg-red-500' : 'bg-green-500'}`}
                        style={{ width: `${txn.fraud_score * 100}%` }}
                      />
                    </div>
                    <span className="text-xs opacity-70">{(txn.fraud_score * 100).toFixed(1)}%</span>
                  </div>
                </td>
                <td className="py-3">
                  {txn.is_fraud ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-500/10 text-red-400 text-xs font-semibold border border-red-500/20">
                      <AlertTriangle className="w-3 h-3" /> BLOCKED
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-500/10 text-green-400 text-xs font-semibold border border-green-500/20">
                      <CheckCircle className="w-3 h-3" /> CLEARED
                    </span>
                  )}
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}
