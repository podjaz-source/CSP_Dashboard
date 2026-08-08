import React from 'react';
import { TradeSignal } from '../types';
import { calculatePayoffData } from '../data/mockMarketData';
import { X, DollarSign, TrendingUp, ShieldCheck, AlertCircle, PlusCircle, CheckCircle2, Sliders, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, ReferenceLine, CartesianGrid } from 'recharts';

interface PayoffVisualizerModalProps {
  signal: TradeSignal | null;
  onClose: () => void;
  onLogTrade: (signal: TradeSignal, contracts: number) => void;
  isLogged: boolean;
}

export const PayoffVisualizerModal: React.FC<PayoffVisualizerModalProps> = ({
  signal,
  onClose,
  onLogTrade,
  isLogged,
}) => {
  if (!signal) return null;

  const [contracts, setContracts] = React.useState(1);
  const [simulatedPrice, setSimulatedPrice] = React.useState(signal.underlyingPrice);

  const rawPayoffData = React.useMemo(() => calculatePayoffData(signal), [signal]);

  // Scale payoff data by contracts count
  const chartData = React.useMemo(() => {
    return rawPayoffData.map((d) => ({
      ...d,
      pnlAtExp: d.pnlAtExp * contracts,
      estMidpointPnl: d.estMidpointPnl * contracts,
    }));
  }, [rawPayoffData, contracts]);

  const maxProfit = Math.round(signal.netCredit * 100 * contracts);
  const maxLoss = Math.round(signal.maxRisk * 100 * contracts);

  // Custom Recharts Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const price = Number(label);
      const pnlAtExp = payload[0]?.value || 0;
      const estMidpoint = payload[1]?.value || 0;

      return (
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl shadow-xl text-xs font-mono space-y-1">
          <p className="text-slate-400">Stock Price: <span className="text-white font-bold">${price.toFixed(2)}</span></p>
          <p className={pnlAtExp >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
            P/L at Expiry: ${pnlAtExp > 0 ? '+' : ''}{pnlAtExp}
          </p>
          <p className="text-amber-300">
            Est. Midpoint P/L: ${estMidpoint > 0 ? '+' : ''}{estMidpoint}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl space-y-5 p-5 sm:p-6 text-white relative animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold font-mono text-emerald-400">{signal.symbol}</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold">
                {signal.strategy.replace(/_/g, ' ')}
              </span>
              <span className="text-xs text-slate-400 font-mono">${signal.underlyingPrice.toFixed(2)}</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Interactive Risk Payoff & Probability Diagram</p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contract Controls & Max Metrics Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Contract Qty</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setContracts((c) => Math.max(1, c - 1))}
                className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded-lg font-bold text-slate-200 cursor-pointer"
              >
                -
              </button>
              <span className="font-bold text-base text-emerald-400 px-1">{contracts}</span>
              <button
                onClick={() => setContracts((c) => c + 1)}
                className="w-7 h-7 bg-slate-800 hover:bg-slate-700 rounded-lg font-bold text-slate-200 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Max Profit Potential</span>
            <span className="text-base font-bold text-emerald-400 block mt-1">+${maxProfit}</span>
            <span className="text-[10px] text-slate-400 font-sans">({signal.netCredit.toFixed(2)} credit / share)</span>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Max Risk / Margin</span>
            <span className="text-base font-bold text-rose-400 block mt-1">${maxLoss}</span>
            <span className="text-[10px] text-slate-400 font-sans">({signal.returnOnCapital.toFixed(1)}% ROC)</span>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Breakeven Price(s)</span>
            <span className="text-xs font-bold text-amber-300 block mt-1">
              {signal.breakevens.map((b) => `$${b.toFixed(2)}`).join(' | ')}
            </span>
            <span className="text-[10px] text-emerald-400 font-sans">{signal.pop}% Win Probability</span>
          </div>
        </div>

        {/* Interactive Payoff Chart */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Profit Zone at Expiry
              <span className="w-3 h-3 rounded bg-rose-500 inline-block ml-2" /> Loss Zone
            </span>
            <span className="font-mono text-[11px] text-slate-500">Current Price: ${signal.underlyingPrice.toFixed(2)}</span>
          </div>

          <div className="h-64 sm:h-72 w-full bg-slate-950 p-3 rounded-xl border border-slate-800">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="50%" stopColor="#10b981" stopOpacity={0.05} />
                    <stop offset="51%" stopColor="#f43f5e" stopOpacity={0.05} />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="price" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />

                {/* Zero line */}
                <ReferenceLine y={0} stroke="#64748b" strokeWidth={1.5} strokeDasharray="2 2" />

                {/* Current Stock Price vertical line */}
                <ReferenceLine
                  x={signal.underlyingPrice}
                  stroke="#38bdf8"
                  strokeWidth={2}
                  label={{ value: 'Current', fill: '#38bdf8', fontSize: 10, position: 'top' }}
                />

                {/* Breakeven Lines */}
                {signal.breakevens.map((b, idx) => (
                  <ReferenceLine
                    key={idx}
                    x={b}
                    stroke="#f59e0b"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    label={{ value: `BE $${b.toFixed(1)}`, fill: '#f59e0b', fontSize: 10, position: 'bottom' }}
                  />
                ))}

                <Area
                  type="monotone"
                  dataKey="pnlAtExp"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#splitColor)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Legs Table Breakdown */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Contract Leg Breakdown</h4>
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden text-xs">
            <table className="w-full text-left font-mono">
              <thead className="bg-slate-900 border-b border-slate-800 text-[10px] text-slate-400">
                <tr>
                  <th className="py-2 px-3">Action</th>
                  <th className="py-2 px-3">Type</th>
                  <th className="py-2 px-3">Strike</th>
                  <th className="py-2 px-3">Delta</th>
                  <th className="py-2 px-3">IV %</th>
                  <th className="py-2 px-3 text-right">Premium / Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {signal.legs.map((leg) => (
                  <tr key={leg.id}>
                    <td className="py-2 px-3">
                      <span className={`font-bold ${leg.action === 'SELL' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {leg.action} ({contracts}x)
                      </span>
                    </td>
                    <td className="py-2 px-3 text-slate-200">{leg.type}</td>
                    <td className="py-2 px-3 font-bold text-white">${leg.strike}</td>
                    <td className="py-2 px-3 text-amber-300">Δ{leg.delta.toFixed(2)}</td>
                    <td className="py-2 px-3 text-slate-400">{leg.iv}%</td>
                    <td className="py-2 px-3 text-right font-bold text-emerald-400">
                      ${leg.bid.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
          <p className="text-[11px] text-slate-400 italic">
            Management Rule: Close position at 50% max profit (${(maxProfit * 0.5).toFixed(0)}) or 21 DTE.
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              onClick={() => {
                onLogTrade(signal, contracts);
                onClose();
              }}
              disabled={isLogged}
              className={`px-5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                isLogged
                  ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30 cursor-default'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
              }`}
            >
              {isLogged ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Logged in Portfolio</span>
                </>
              ) : (
                <>
                  <PlusCircle className="w-4 h-4" />
                  <span>Log {contracts} Contract{contracts > 1 ? 's' : ''} Trade</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
