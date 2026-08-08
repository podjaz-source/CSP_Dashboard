import React from 'react';
import { TradeSignal } from '../types';
import { SignalCard } from './SignalCard';
import { LayoutGrid, List, SlidersHorizontal, Sparkles, AlertCircle, BarChart2, PlusCircle, CheckCircle2 } from 'lucide-react';

interface SignalGridProps {
  signals: TradeSignal[];
  onOpenPayoff: (signal: TradeSignal) => void;
  onAnalyzeAI: (signal: TradeSignal) => void;
  onLogTrade: (signal: TradeSignal) => void;
  loggedSignalIds: Set<string>;
}

export const SignalGrid: React.FC<SignalGridProps> = ({
  signals,
  onOpenPayoff,
  onAnalyzeAI,
  onLogTrade,
  loggedSignalIds,
}) => {
  const [viewMode, setViewMode] = React.useState<'GRID' | 'TABLE'>('GRID');

  if (signals.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-slate-800 text-amber-400 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">No Trade Signals Match Current Filters</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            Try adjusting your DTE slider, reducing the minimum IV Rank threshold, or enabling more strategy types to discover high-probability option selling setups.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Grid Control Bar */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span className="font-mono">
          Showing <span className="text-emerald-400 font-bold">{signals.length}</span> high-probability credit trades
        </span>

        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setViewMode('GRID')}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'GRID' ? 'bg-slate-800 text-emerald-400' : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('TABLE')}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'TABLE' ? 'bg-slate-800 text-emerald-400' : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Tabular View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'GRID' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {signals.map((sig) => (
            <SignalCard
              key={sig.id}
              signal={sig}
              onOpenPayoff={onOpenPayoff}
              onAnalyzeAI={onAnalyzeAI}
              onLogTrade={onLogTrade}
              isLogged={loggedSignalIds.has(sig.id)}
            />
          ))}
        </div>
      ) : (
        /* Tabular View */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 font-mono uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Symbol</th>
                  <th className="py-3 px-4">Strategy</th>
                  <th className="py-3 px-4">IV Rank</th>
                  <th className="py-3 px-4">DTE</th>
                  <th className="py-3 px-4">Net Credit</th>
                  <th className="py-3 px-4">Max Risk</th>
                  <th className="py-3 px-4">ROC %</th>
                  <th className="py-3 px-4">POP %</th>
                  <th className="py-3 px-4">Theta</th>
                  <th className="py-3 px-4 text-center">Score</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {signals.map((sig) => {
                  const isLogged = loggedSignalIds.has(sig.id);
                  return (
                    <tr key={sig.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-white">
                        <div className="flex items-center gap-2">
                          <span className="text-emerald-400 font-mono text-sm">{sig.symbol}</span>
                          <span className="text-slate-400 text-[10px] font-normal">${sig.underlyingPrice.toFixed(2)}</span>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-200 border border-slate-700">
                          {sig.strategy.replace(/_/g, ' ')}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <span className={`font-bold ${sig.ivRank >= 70 ? 'text-rose-400' : 'text-amber-400'}`}>
                          {sig.ivRank}%
                        </span>
                      </td>

                      <td className="py-3 px-4 text-slate-200">{sig.dte}d</td>

                      <td className="py-3 px-4 text-emerald-400 font-bold">
                        ${sig.netCredit.toFixed(2)}
                      </td>

                      <td className="py-3 px-4 text-rose-400">
                        ${(sig.maxRisk * 100).toFixed(0)}
                      </td>

                      <td className="py-3 px-4 text-teal-300 font-bold">
                        {sig.returnOnCapital.toFixed(1)}%
                      </td>

                      <td className="py-3 px-4 text-emerald-400 font-bold">
                        {sig.pop}%
                      </td>

                      <td className="py-3 px-4 text-amber-400">
                        +${sig.theta.toFixed(2)}/d
                      </td>

                      <td className="py-3 px-4 text-center">
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold text-[11px]">
                          {sig.signalScore}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onOpenPayoff(sig)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg cursor-pointer"
                            title="Payoff Chart"
                          >
                            <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
                          </button>

                          <button
                            onClick={() => onAnalyzeAI(sig)}
                            className="p-1.5 bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 rounded-lg cursor-pointer"
                            title="AI Analysis"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onLogTrade(sig)}
                            disabled={isLogged}
                            className={`p-1.5 rounded-lg cursor-pointer ${
                              isLogged ? 'bg-slate-800 text-emerald-400' : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                            }`}
                            title={isLogged ? 'In Portfolio' : 'Log Trade'}
                          >
                            {isLogged ? <CheckCircle2 className="w-3.5 h-3.5" /> : <PlusCircle className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
