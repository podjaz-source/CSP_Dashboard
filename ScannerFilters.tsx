export type OptionStrategyType = 
  | 'PUT_CREDIT_SPREAD'
  | 'CALL_CREDIT_SPREAD'
  | 'IRON_CONDOR'
  | 'CASH_SECURED_PUT'
  | 'COVERED_CALL'
  | 'SHORT_STRANGLE'
  | 'SHORT_STRADDLE'
  | 'JADE_LIZARD';

export type MarketCategory = 
  | 'INDEX_ETF'
  | 'TECH'
  | 'FINANCE'
  | 'HEALTHCARE'
  | 'ENERGY'
  | 'CONSUMER'
  | 'CRYPTO_ETF';

export interface OptionLeg {
  id: string;
  type: 'CALL' | 'PUT';
  action: 'SELL' | 'BUY';
  strike: number;
  delta: number;
  iv: number;
  bid: number;
  ask: number;
}

export interface TradeSignal {
  id: string;
  symbol: string;
  companyName: string;
  underlyingPrice: number;
  priceChange24h: number;
  priceChangePercent: number;
  iv: number; // e.g., 38.5%
  ivRank: number; // 0 - 100
  ivPercentile: number; // 0 - 100
  strategy: OptionStrategyType;
  expirationDate: string;
  dte: number; // Days To Expiration
  legs: OptionLeg[];
  netCredit: number; // Credit per share (e.g. $1.45 -> $145 contract)
  maxRisk: number; // Max loss per contract
  returnOnCapital: number; // ROC % e.g. 28.5
  annualizedRoc: number; // % e.g. 240
  pop: number; // Probability of Profit % e.g. 78
  delta: number; // Net delta
  theta: number; // Net theta ($ earned per day per contract)
  vega: number; // Net vega
  gamma: number; // Net gamma
  breakevens: number[];
  signalScore: number; // 0 - 100
  signalTag: 'STRONG_SELL' | 'HIGH_IV_RANK' | 'EARNINGS_CRUSH' | 'DELTA_NEUTRAL' | 'HIGH_POP';
  sector: MarketCategory;
  earningsDate?: string;
  earningsBeforeExp: boolean;
  technicalContext: string;
  aiAnalysis?: string;
}

export interface FilterCriteria {
  minDte: number;
  maxDte: number;
  minIvRank: number;
  minPop: number;
  minNetCredit: number;
  maxRiskReward: number; // ratio e.g. 4.0
  strategies: OptionStrategyType[];
  sectors: MarketCategory[];
  avoidEarnings: boolean;
  searchQuery: string;
  sortBy: 'signalScore' | 'ivRank' | 'annualizedRoc' | 'pop' | 'theta';
  sortOrder: 'asc' | 'desc';
}

export interface SavedPosition {
  id: string;
  signal: TradeSignal;
  entryDate: string;
  entryPrice: number; // Credit received per contract
  currentMarketValue: number; // Current cost to close per contract
  contracts: number;
  status: 'OPEN' | 'CLOSED' | 'ROLLED';
  targetProfitPercent: number; // e.g. 50%
  stopLossPercent: number; // e.g. 200%
  pnl: number;
  pnlPercent: number;
  notes?: string;
}

export interface MarketOverview {
  vix: number;
  vixChangePercent: number;
  spxIvRank: number;
  marketRegime: 'HIGH_VOLATILITY_SELLER' | 'NEUTRAL_RANGED' | 'LOW_VOLATILITY_MOMENTUM';
  totalDailyTheta: number;
  scannedSymbolsCount: number;
  topSignalCount: number;
}
