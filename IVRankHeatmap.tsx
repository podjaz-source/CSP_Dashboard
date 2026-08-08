import React from 'react';
import { FilterCriteria, OptionStrategyType, MarketCategory } from '../types';
import { Filter, Sliders, Search, ShieldAlert, Sparkles, RefreshCw, ChevronDown, Check } from 'lucide-react';

interface ScannerFiltersProps {
  filters: FilterCriteria;
  setFilters: React.Dispatch<React.SetStateAction<FilterCriteria>>;
  onResetFilters: () => void;
  resultCount: number;
}

const STRATEGY_LABELS: Record<OptionStrategyType, string> = {
  PUT_CREDIT_SPREAD: 'Put Credit Spread',
  CALL_CREDIT_SPREAD: 'Call Credit Spread',
  IRON_CONDOR: 'Iron Condor',
  CASH_SECURED_PUT: 'Cash-Secured Put',
  COVERED_CALL: 'Covered Call',
  SHORT_STRANGLE: 'Short Strangle',
  SHORT_STRADDLE: 'Short Straddle',
  JADE_LIZARD: 'Jade Lizard',
};

const SECTOR_LABELS: Record<MarketCategory, string> = {
  INDEX_ETF: 'Index & ETFs',
  TECH: 'Big Tech',
  FINANCE: 'Financials',
  HEALTHCARE: 'Healthcare',
  ENERGY: 'Energy',
  CONSUMER: 'Consumer',
  CRYPTO_ETF: 'Crypto ETFs',
};

export const ScannerFilters: React.FC<ScannerFiltersProps> = ({
  filters,
  setFilters,
  onResetFilters,
  resultCount,
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const toggleStrategy = (strategy: OptionStrategyType) => {
    setFilters((prev) => {
      const exists = prev.strategies.includes(strategy);
      const nextStrategies = exists
        ? prev.strategies.filter((s) => s !== strategy)
        : [...prev.strategies, strategy];
      return { ...prev, strategies: nextStrategies };
    });
  };

  const toggleSector = (sector: MarketCategory) => {
    setFilters((prev) => {
      const exists = prev.sectors.includes(sector);
      const nextSectors = exists
        ? prev.sectors.filter((s) => s !== sector)
        : [...prev.sectors, sector];
      return { ...prev, sectors: nextSectors };
    });
  };

  const applyPreset = (presetName: string) => {
    switch (presetName) {
      case 'TASTYTRADE_45':
        setFilters((prev) => ({
          ...prev,
          minDte: 30,
          maxDte: 50,
          minIvRank: 50,
          minPop: 70,
          avoidEarnings: true,
          strategies: ['PUT_CREDIT_SPREAD', 'CALL_CREDIT_SPREAD', 'IRON_CONDOR', 'SHORT_STRANGLE'],
        }));
        break;
      case 'HIGH_IV_CRUSH':
        setFilters((prev) => ({
          ...prev,
          minDte: 14,
          maxDte: 45,
          minIvRank: 75,
          minPop: 65,
          avoidEarnings: false,
          strategies: ['PUT_CREDIT_SPREAD', 'CASH_SECURED_PUT', 'JADE_LIZARD', 'SHORT_STRANGLE'],
        }));
        break;
      case 'WHEEL_STRATEGY':
        setFilters((prev) => ({
          ...prev,
          minDte: 25,
          maxDte: 45,
          minIvRank: 40,
          minPop: 75,
          avoidEarnings: true,
          strategies: ['CASH_SECURED_PUT', 'COVERED_CALL'],
        }));
        break;
      case 'INDEX_CONDORS':
        setFilters((prev) => ({
          ...prev,
          minDte: 30,
          maxDte: 60,
          minIvRank: 45,
          minPop: 75,
          avoidEarnings: true,
          strategies: ['IRON_CONDOR'],
          sectors: ['INDEX_ETF'],
        }));
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-5 shadow-lg space-y-4">
      {/* Top Bar: Search & Preset Buttons */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
            placeholder="Search symbol (e.g. NVDA, SPY, TSLA)..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40"
          />
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 text-[11px] font-medium mr-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Presets:
          </span>
          <button
            onClick={() => applyPreset('TASTYTRADE_45')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-medium border border-slate-700/60 transition-colors cursor-pointer"
          >
            🎯 Tastytrade 45 DTE
          </button>
          <button
            onClick={() => applyPreset('HIGH_IV_CRUSH')}
            className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 rounded-lg text-[11px] font-medium border border-rose-500/20 transition-colors cursor-pointer"
          >
            🔥 High IV Crush (&gt;75)
          </button>
          <button
            onClick={() => applyPreset('WHEEL_STRATEGY')}
            className="px-2.5 py-1 bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 rounded-lg text-[11px] font-medium border border-teal-500/20 transition-colors cursor-pointer"
          >
            🔄 The Wheel (CSPs)
          </button>
          <button
            onClick={() => applyPreset('INDEX_CONDORS')}
            className="px-2.5 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 rounded-lg text-[11px] font-medium border border-indigo-500/20 transition-colors cursor-pointer"
          >
            🛡️ Index Condors
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-1 bg-slate-950 hover:bg-slate-800 text-emerald-400 rounded-lg text-xs font-semibold border border-slate-800 flex items-center gap-1 cursor-pointer ml-auto"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{isExpanded ? 'Hide Filters' : 'All Filters'}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Primary Strategy Pills Bar (Always Visible) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-400 text-xs font-medium mr-1">Strategies:</span>
          {(Object.keys(STRATEGY_LABELS) as OptionStrategyType[]).map((st) => {
            const active = filters.strategies.includes(st);
            return (
              <button
                key={st}
                onClick={() => toggleStrategy(st)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1 ${
                  active
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800/80'
                }`}
              >
                {active && <Check className="w-3 h-3 text-emerald-400" />}
                <span>{STRATEGY_LABELS[st]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
            <span>Sort:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
              className="bg-transparent text-emerald-400 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="signalScore">Signal Score (Best)</option>
              <option value="ivRank">Highest IV Rank</option>
              <option value="annualizedRoc">Highest ROC %</option>
              <option value="pop">Highest POP %</option>
              <option value="theta">Highest Theta ($/day)</option>
            </select>
          </div>

          <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
            {resultCount} Signals Found
          </span>
        </div>
      </div>

      {/* Expanded Filter Panel */}
      {isExpanded && (
        <div className="pt-3 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          {/* Column 1: Sliders (DTE & IV Rank) */}
          <div className="space-y-3.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
            <div className="space-y-1.5">
              <div className="flex justify-between font-medium">
                <span className="text-slate-300">Days to Expiration (DTE):</span>
                <span className="font-mono text-emerald-400">{filters.minDte} - {filters.maxDte} Days</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="7"
                  max="90"
                  value={filters.minDte}
                  onChange={(e) => setFilters((prev) => ({ ...prev, minDte: Number(e.target.value) }))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <input
                  type="range"
                  min="15"
                  max="120"
                  value={filters.maxDte}
                  onChange={(e) => setFilters((prev) => ({ ...prev, maxDte: Number(e.target.value) }))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
              <p className="text-[10px] text-slate-500">Sweet spot is 30-45 DTE for optimal Theta decay vs Gamma risk.</p>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-medium">
                <span className="text-slate-300">Min IV Rank (IVR):</span>
                <span className="font-mono text-rose-400">{filters.minIvRank}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                step="5"
                value={filters.minIvRank}
                onChange={(e) => setFilters((prev) => ({ ...prev, minIvRank: Number(e.target.value) }))}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <p className="text-[10px] text-slate-500">Only sell option premium when IV Rank &gt; 50.</p>
            </div>
          </div>

          {/* Column 2: Sliders (Min POP & Sector Filter) */}
          <div className="space-y-3.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
            <div className="space-y-1.5">
              <div className="flex justify-between font-medium">
                <span className="text-slate-300">Min Probability of Profit (POP):</span>
                <span className="font-mono text-emerald-400">{filters.minPop}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="90"
                step="5"
                value={filters.minPop}
                onChange={(e) => setFilters((prev) => ({ ...prev, minPop: Number(e.target.value) }))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-slate-300 font-medium block">Filter Sectors:</span>
              <div className="flex flex-wrap gap-1">
                {(Object.keys(SECTOR_LABELS) as MarketCategory[]).map((sec) => {
                  const active = filters.sectors.length === 0 || filters.sectors.includes(sec);
                  return (
                    <button
                      key={sec}
                      onClick={() => toggleSector(sec)}
                      className={`px-2 py-0.5 rounded text-[10px] font-medium cursor-pointer ${
                        active
                          ? 'bg-slate-800 text-slate-200 border border-slate-700'
                          : 'bg-slate-950 text-slate-600 border border-slate-900'
                      }`}
                    >
                      {SECTOR_LABELS[sec]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 3: Avoid Earnings & Reset */}
          <div className="space-y-3.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 flex flex-col justify-between">
            <div className="space-y-2">
              <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-200 font-medium text-xs">Avoid Earnings Before Expiry</span>
                </div>
                <input
                  type="checkbox"
                  checked={filters.avoidEarnings}
                  onChange={(e) => setFilters((prev) => ({ ...prev, avoidEarnings: e.target.checked }))}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer rounded"
                />
              </label>
              <p className="text-[10px] text-slate-500 px-1">
                Filters out trades where earnings announcement occurs prior to option expiration date to protect against unexpected gaps.
              </p>
            </div>

            <button
              onClick={onResetFilters}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
