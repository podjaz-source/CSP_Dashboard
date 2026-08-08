import React from 'react';
import { TradeSignal } from '../types';
import { Sparkles, BarChart2, ShieldCheck, AlertTriangle, TrendingUp, DollarSign, Clock, ArrowRight, PlusCircle, CheckCircle2 } from 'lucide-react';

interface SignalCardProps {
  signal: TradeSignal;
  onOpenPayoff: (signal: TradeSignal) => void;
  onAnalyzeAI: (signal: TradeSignal) => void;
  onLogTrade: (signal: TradeSignal) => void;
  isLogged: boolean;
}

const STRATEGY_COLOR: Record<string, string> = {
  PUT_CREDIT_SPREAD: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  CALL_CREDIT_SPREAD: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  IRON_CONDOR: 'bg-teal-500/10 text-teal-300 border-teal-500/30',
  CASH_SECURED_PUT: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
  COVERED_CALL: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
  SHORT_STRANGLE: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  JADE_LIZARD: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
};

export const SignalCard: React.FC<SignalCardProps> = ({
  signal,
  onOpenPayoff,
  onAnalyzeAI,
  onLogTrade,
  isLogged,
}) => {
  const [showLegs, setShowLegs] = React.useState(false);

  // Score color helper
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 border-emerald-500 bg-emerald-500/10';
    if (score >= 80) return 'text-teal-400 border-teal-500 bg-teal-500/10';
    return 'text-amber-400 border-amber-500 bg-amber-500/10';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-4 md:p-5 shadow-lg hover:shadow-2xl transition-all duration-200 flex flex-col justify-between space-y-4 group">
      {/* Card Header: Ticker, Price, Score, Strategy */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold font-mono text-white tracking-wide group-hover:text-emerald-400 transition-colors">
                {signal.symbol}
              </h2>
              <span className="text-xs text-slate-400 font-mono font-semibold">
                ${signal.underlyingPrice.toFixed(2)}
              </span>
              <span className={`text-[11px] font-mono font-medium ${signal.priceChangePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {signal.priceChangePercent >= 0 ? '+' : ''}{signal.priceChangePercent}%
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate max-w-[200px] sm:max-w-[260px]">{signal.companyName}</p>
          </div>

          {/* Signal Score Badge */}
          <div className={`flex flex-col items-center justify-center px-2.5 py-1 rounded-xl border font-mono font-bold ${getScoreColor(signal.signalScore)}`}>
            <span className="text-[10px] text-slate-400 uppercase font-sans font-medium tracking-wider">Score</span>
            <span className="text-sm">{signal.signalScore}</span>
          </div>
        </div>

        {/* Strategy & IV Rank Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${STRATEGY_COLOR[signal.strategy] || 'bg-slate-800 text-slate-200'}`}>
            {signal.strategy.replace(/_/g, ' ')}
          </span>

          {/* IV Rank Badge */}
          <span className={`px-2 py-0.5 rounded-lg text-[11px] font-mono font-semibold border ${
            signal.ivRank >= 70
              ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              : signal.ivRank >= 50
              ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
              : 'bg-slate-800 text-slate-300 border-slate-700'
          }`}>
            IVR: {signal.ivRank}% (IV {signal.iv}%)
          </span>

          {/* Earnings Warning Badge */}
          {signal.earningsBeforeExp ? (
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              Earnings {signal.earningsDate}
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-emerald-500/5 text-emerald-400/80 border border-emerald-500/20 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              No Earnings Risk
            </span>
          )}
        </div>
      </div>

      {/* Key Metrics Dashboard Grid */}
      <div className="grid grid-cols-2 gap-2 bg-slate-950/70 p-3 rounded-xl border border-slate-800/80 text-xs font-mono">
        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Net Credit Collected</span>
          <div className="text-emerald-400 font-bold text-base font-mono">
            ${signal.netCredit.toFixed(2)} <span className="text-xs font-normal text-slate-400">(${(signal.netCredit * 100).toFixed(0)}/ctr)</span>
          </div>
        </div>

        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Return on Capital (ROC)</span>
          <div className="text-teal-300 font-bold text-base font-mono">
            {signal.returnOnCapital.toFixed(1)}% <span className="text-[10px] font-normal text-emerald-400">({signal.annualizedRoc}% Ann.)</span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800/60">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Probability of Profit</span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all"
                style={{ width: `${signal.pop}%` }}
              />
            </div>
            <span className="text-emerald-400 font-bold text-xs">{signal.pop}%</span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800/60">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">Expiry & DTE</span>
          <div className="text-slate-200 font-medium text-xs font-mono">
            {signal.expirationDate} <span className="text-amber-400 font-bold">({signal.dte} DTE)</span>
          </div>
        </div>
      </div>

      {/* Greeks & Breakeven Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800/80">
          <span className="text-slate-400 flex items-center gap-1 font-sans">
            <Clock className="w-3 h-3 text-amber-400" /> Theta:
          </span>
          <span className="text-amber-400 font-bold">+${signal.theta.toFixed(2)}/day</span>

          <div className="h-3 w-px bg-slate-800" />

          <span className="text-slate-400 flex items-center gap-1 font-sans">
            Delta:
          </span>
          <span className={signal.delta > 0 ? 'text-emerald-400' : 'text-rose-400'}>
            {signal.delta > 0 ? '+' : ''}{signal.delta.toFixed(1)}
          </span>

          <div className="h-3 w-px bg-slate-800" />

          <span className="text-slate-400 font-sans">Max Loss:</span>
          <span className="text-rose-400 font-bold">${(signal.maxRisk * 100).toFixed(0)}</span>
        </div>

        {/* Breakeven prices */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono">
          <span>Breakeven:</span>
          <span className="text-slate-200 font-semibold">
            {signal.breakevens.map((b) => `$${b.toFixed(2)}`).join(' | ')}
          </span>
        </div>
      </div>

      {/* Leg Breakdown Accordion */}
      <div>
        <button
          onClick={() => setShowLegs(!showLegs)}
          className="text-[11px] text-slate-400 hover:text-emerald-400 font-medium transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span>{showLegs ? 'Hide Contract Legs' : 'Show Contract Legs'}</span>
          <ArrowRight className={`w-3 h-3 transition-transform ${showLegs ? 'rotate-90' : ''}`} />
        </button>

        {showLegs && (
          <div className="mt-2 space-y-1 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px] font-mono">
            {signal.legs.map((leg) => (
              <div key={leg.id} className="flex items-center justify-between py-0.5">
                <span className={`font-bold ${leg.action === 'SELL' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {leg.action} 1 {signal.symbol} ${leg.strike} {leg.type}
                </span>
                <span className="text-slate-400">
                  $\{(leg.bid).toFixed(2)} / Δ{leg.delta.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Card Actions Footer */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onOpenPayoff(signal)}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Open Interactive Risk Payoff Graph"
          >
            <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Payoff Chart</span>
          </button>

          <button
            onClick={() => onAnalyzeAI(signal)}
            className="px-3 py-1.5 bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Get Gemini AI Analysis & Risk Plan"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>AI Evaluation</span>
          </button>
        </div>

        <button
          onClick={() => onLogTrade(signal)}
          disabled={isLogged}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
            isLogged
              ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30 cursor-default'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20'
          }`}
        >
          {isLogged ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>In Portfolio</span>
            </>
          ) : (
            <>
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Log Trade</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
