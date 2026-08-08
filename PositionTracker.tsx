import React from 'react';
import { MarketOverview } from '../types';
import { TrendingUp, Activity, Zap, Sparkles, Shield, BookOpen, Clock, DollarSign, Layers } from 'lucide-react';

interface HeaderProps {
  overview: MarketOverview;
  activeTab: 'SCANNER' | 'POSITIONS' | 'HEATMAP' | 'AI_ADVISOR';
  setActiveTab: (tab: 'SCANNER' | 'POSITIONS' | 'HEATMAP' | 'AI_ADVISOR') => void;
  openRules: () => void;
  onScanMarketAI: () => void;
  isScanningAI: boolean;
  activePositionCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  overview,
  activeTab,
  setActiveTab,
  openRules,
  onScanMarketAI,
  isScanningAI,
  activePositionCount
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-xl">
      {/* Top Banner Ticker */}
      <div className="bg-slate-950/80 border-b border-slate-800/80 px-4 py-1.5 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 font-medium">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400">VIX:</span>
            <span className="font-mono text-emerald-400 font-semibold">{overview.vix.toFixed(2)}</span>
            <span className="text-emerald-400/90 text-[10px] font-mono">({overview.vixChangePercent > 0 ? '+' : ''}{overview.vixChangePercent}%)</span>
          </div>

          <div className="h-3 w-px bg-slate-800" />

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">SPX IV Rank:</span>
            <span className={`font-mono font-semibold ${overview.spxIvRank > 60 ? 'text-rose-400' : 'text-amber-400'}`}>
              {overview.spxIvRank}%
            </span>
          </div>

          <div className="h-3 w-px bg-slate-800" />

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Regime:</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              ⚡ HIGH IV SELLER ZONE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-slate-300">
            <DollarSign className="w-3.5 h-3.5 text-amber-400" />
            <span>Portfolio Theta:</span>
            <span className="font-mono text-amber-400 font-bold">+${overview.totalDailyTheta.toFixed(2)}/day</span>
          </div>
          <button
            onClick={openRules}
            className="flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors text-xs font-medium cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Option Rules Cheat Sheet</span>
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-950/40 border border-emerald-400/30">
            <Zap className="w-5 h-5 text-white fill-white/20" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white font-sans">
                DeltaTheta <span className="text-emerald-400 font-mono text-sm font-semibold">Pro</span>
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700">
                OPTION SELLER
              </span>
            </div>
            <p className="text-xs text-slate-400">
              High-Probability Credit Scanner & Signal Matrix
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab('SCANNER')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'SCANNER'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Trade Signals Scanner</span>
          </button>

          <button
            onClick={() => setActiveTab('POSITIONS')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer relative ${
              activeTab === 'POSITIONS'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Active Positions</span>
            {activePositionCount > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full font-mono text-[10px] font-bold ${
                activeTab === 'POSITIONS' ? 'bg-slate-950 text-emerald-400' : 'bg-emerald-500 text-slate-950'
              }`}>
                {activePositionCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('HEATMAP')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'HEATMAP'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>IV Rank Heatmap</span>
          </button>

          <button
            onClick={() => setActiveTab('AI_ADVISOR')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'AI_ADVISOR'
                ? 'bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 font-semibold shadow-md shadow-teal-500/20'
                : 'text-teal-400 hover:text-teal-300 hover:bg-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 fill-teal-400/20" />
            <span>Option AI Advisor</span>
          </button>
        </div>

        {/* AI Scanner Action */}
        <button
          onClick={onScanMarketAI}
          disabled={isScanningAI}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl font-medium text-xs shadow-lg shadow-emerald-950/50 border border-emerald-400/30 transition-all cursor-pointer disabled:opacity-50"
        >
          <Sparkles className={`w-4 h-4 text-emerald-200 ${isScanningAI ? 'animate-spin' : ''}`} />
          <span>{isScanningAI ? 'Scanning Market with AI...' : 'AI Volatility Scan'}</span>
        </button>
      </div>
    </header>
  );
};
