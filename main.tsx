import React from 'react';
import { SavedPosition } from '../types';
import { DollarSign, Clock, CheckCircle2, TrendingUp, AlertTriangle, Layers, Trash2, ArrowUpRight, Sparkles, ShieldAlert } from 'lucide-react';

interface PositionTrackerProps {
  positions: SavedPosition[];
  onClosePosition: (id: string) => void;
  onRollPosition: (position: SavedPosition) => void;
}

export const PositionTracker: React.FC<PositionTrackerProps> = ({
  positions,
  onClosePosition,
  onRollPosition,
}) => {
  const totalPnl = positions.reduce((acc, p) => acc + p.pnl, 0);
  const totalTheta = positions.reduce((acc, p) => acc + (p.signal.theta * p.contracts), 0);
  const totalMarginAllocated = positions.reduce((acc, p) => acc + (p.signal.maxRisk * 100 * p.contracts), 0);
  const totalContracts = positions.reduce((acc, p) => acc + p.contracts, 0);

  return (
    <div className="space-y-6">
      {/* Portfolio Performance Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Total Un-Realized P/L</span>
            <span className={`text-2xl font-bold font-mono mt-1 block ${totalPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              ${totalPnl >= 0 ? '+' : ''}{totalPnl.toFixed(2)}
            </span>
          </div>
          <div className={`p-3 rounded-xl ${totalPnl >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Daily Portfolio Theta</span>
            <span className="text-2xl font-bold font-mono text-amber-400 mt-1 block">
              +${totalTheta.toFixed(2)}/day
            </span>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Margin Capital Allocated</span>
            <span className="text-2xl font-bold font-mono text-slate-200 mt-1 block">
              ${totalMarginAllocated.toFixed(0)}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-800 text-slate-300">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Open Positions / Contracts</span>
            <span className="text-2xl font-bold font-mono text-teal-300 mt-1 block">
              {positions.length} Trades <span className="text-xs text-slate-400">({totalContracts} ctrs)</span>
            </span>
          </div>
          <div className="p-3 rounded-xl bg-teal-500/10 text-teal-300">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Active Positions Table / List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Active Option Selling Positions</span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Manage at 50% Max Profit Target
          </span>
        </div>

        {positions.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <p className="text-sm font-medium text-slate-300">No active positions logged yet.</p>
            <p className="text-xs text-slate-500">Go to the Trade Signals Scanner and click "Log Trade" to track your open credit positions.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {positions.map((pos) => {
              const maxPossibleProfit = pos.entryPrice * 100 * pos.contracts;
              const isProfitTargetReached = pos.pnlPercent >= 50;

              return (
                <div
                  key={pos.id}
                  className={`bg-slate-950 border rounded-2xl p-4 space-y-3 transition-all ${
                    isProfitTargetReached
                      ? 'border-emerald-500/60 ring-1 ring-emerald-500/30'
                      : 'border-slate-800'
                  }`}
                >
                  {/* Position Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold font-mono text-white">{pos.signal.symbol}</span>
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold">
                        {pos.signal.strategy.replace(/_/g, ' ')}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {pos.contracts} Contract{pos.contracts > 1 ? 's' : ''}
                      </span>
                    </div>

                    {/* Alert Banner for 50% Max Profit */}
                    {isProfitTargetReached && (
                      <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold font-mono animate-pulse flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        50% MAX PROFIT REACHED! TAKE PROFIT
                      </span>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onRollPosition(pos)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl transition-colors cursor-pointer"
                      >
                        Roll Trade
                      </button>
                      <button
                        onClick={() => onClosePosition(pos.id)}
                        className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Close Position</span>
                      </button>
                    </div>
                  </div>

                  {/* Profit Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Profit Target Progress:</span>
                      <span className="text-emerald-400 font-bold">
                        {pos.pnlPercent.toFixed(1)}% of Max Profit (${pos.pnl.toFixed(2)} / ${maxPossibleProfit.toFixed(0)})
                      </span>
                    </div>

                    <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800 relative">
                      {/* 50% Marker */}
                      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-amber-400/80 z-10" title="50% Profit Target" />
                      <div
                        className={`h-full rounded-full transition-all ${
                          isProfitTargetReached ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(0, pos.pnlPercent))}%` }}
                      />
                    </div>
                  </div>

                  {/* Position Details Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono bg-slate-900/80 p-3 rounded-xl border border-slate-800/80">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Entry Credit</span>
                      <span className="text-emerald-400 font-bold">${pos.entryPrice.toFixed(2)} / share</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Cost to Close Now</span>
                      <span className="text-slate-200 font-bold">${pos.currentMarketValue.toFixed(2)} / share</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Daily Theta Cash Flow</span>
                      <span className="text-amber-400 font-bold">+${(pos.signal.theta * pos.contracts).toFixed(2)} / day</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Expiration & DTE</span>
                      <span className="text-slate-200 font-bold">{pos.signal.expirationDate} ({pos.signal.dte} DTE)</span>
                    </div>
                  </div>

                  {pos.notes && (
                    <p className="text-xs text-slate-400 italic bg-slate-900/40 p-2 rounded-lg border border-slate-800/60">
                      💡 {pos.notes}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
