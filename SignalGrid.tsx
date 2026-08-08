import { TradeSignal, MarketOverview, FilterCriteria, SavedPosition, OptionStrategyType, OptionLeg } from '../types';

export const INITIAL_MARKET_OVERVIEW: MarketOverview = {
  vix: 19.85,
  vixChangePercent: +4.2,
  spxIvRank: 64,
  marketRegime: 'HIGH_VOLATILITY_SELLER',
  totalDailyTheta: 142.50,
  scannedSymbolsCount: 148,
  topSignalCount: 24,
};

export const RAW_TICKERS = [
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 128.40, changePct: +2.15, iv: 52.4, ivRank: 78, ivPercentile: 82, sector: 'TECH' as const, earningsDate: '2026-08-27' },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF Trust', price: 545.20, changePct: -0.45, iv: 21.2, ivRank: 68, ivPercentile: 71, sector: 'INDEX_ETF' as const, earningsDate: undefined },
  { symbol: 'TSLA', name: 'Tesla Inc', price: 215.80, changePct: -3.80, iv: 68.1, ivRank: 89, ivPercentile: 91, sector: 'CONSUMER' as const, earningsDate: '2026-10-18' },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 472.50, changePct: -0.85, iv: 26.8, ivRank: 62, ivPercentile: 65, sector: 'INDEX_ETF' as const, earningsDate: undefined },
  { symbol: 'AAPL', name: 'Apple Inc', price: 224.10, changePct: +0.60, iv: 31.5, ivRank: 58, ivPercentile: 60, sector: 'TECH' as const, earningsDate: '2026-10-31' },
  { symbol: 'AMD', name: 'Advanced Micro Devices', price: 142.30, changePct: -1.90, iv: 58.6, ivRank: 81, ivPercentile: 84, sector: 'TECH' as const, earningsDate: '2026-08-20' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', price: 418.90, changePct: +0.25, iv: 28.4, ivRank: 51, ivPercentile: 53, sector: 'TECH' as const, earningsDate: '2026-10-24' },
  { symbol: 'AMZN', name: 'Amazon.com Inc', price: 182.60, changePct: -1.15, iv: 39.2, ivRank: 72, ivPercentile: 74, sector: 'CONSUMER' as const, earningsDate: '2026-10-26' },
  { symbol: 'META', name: 'Meta Platforms Inc', price: 512.40, changePct: +1.40, iv: 41.0, ivRank: 75, ivPercentile: 77, sector: 'TECH' as const, earningsDate: '2026-10-25' },
  { symbol: 'COIN', name: 'Coinbase Global Inc', price: 218.70, changePct: +5.60, iv: 84.2, ivRank: 92, ivPercentile: 94, sector: 'CRYPTO_ETF' as const, earningsDate: '2026-11-02' },
  { symbol: 'IWM', name: 'iShares Russell 2000 ETF', price: 210.30, changePct: -1.20, iv: 30.5, ivRank: 66, ivPercentile: 69, sector: 'INDEX_ETF' as const, earningsDate: undefined },
  { symbol: 'XLE', name: 'Energy Select Sector SPDR', price: 88.40, changePct: +0.85, iv: 32.1, ivRank: 64, ivPercentile: 68, sector: 'ENERGY' as const, earningsDate: undefined },
  { symbol: 'TLT', name: 'iShares 20+ Year Treasury Bond', price: 96.80, changePct: -0.30, iv: 19.5, ivRank: 48, ivPercentile: 50, sector: 'INDEX_ETF' as const, earningsDate: undefined },
  { symbol: 'UNH', name: 'UnitedHealth Group', price: 568.20, changePct: +0.95, iv: 24.8, ivRank: 55, ivPercentile: 58, sector: 'HEALTHCARE' as const, earningsDate: '2026-10-15' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co', price: 212.10, changePct: -0.10, iv: 22.9, ivRank: 52, ivPercentile: 54, sector: 'FINANCE' as const, earningsDate: '2026-10-11' },
];

export function generateInitialSignals(): TradeSignal[] {
  const today = new Date();
  
  // Helper to get formatted expiration date strings
  const getExpDate = (daysAhead: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().split('T')[0];
  };

  const signals: TradeSignal[] = [
    // 1. NVDA Put Credit Spread
    {
      id: 'sig-nvda-pcs-01',
      symbol: 'NVDA',
      companyName: 'NVIDIA Corporation',
      underlyingPrice: 128.40,
      priceChange24h: 2.70,
      priceChangePercent: 2.15,
      iv: 52.4,
      ivRank: 78,
      ivPercentile: 82,
      strategy: 'PUT_CREDIT_SPREAD',
      expirationDate: getExpDate(38),
      dte: 38,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 115, delta: -0.16, iv: 54.1, bid: 2.85, ask: 2.95 },
        { id: 'leg-2', type: 'PUT', action: 'BUY', strike: 105, delta: -0.06, iv: 58.2, bid: 1.10, ask: 1.20 },
      ],
      netCredit: 1.70, // $170
      maxRisk: 8.30, // ($10 width - $1.70 credit = $8.30 -> $830)
      returnOnCapital: 20.48, // (1.70 / 8.30) * 100
      annualizedRoc: 196.6,
      pop: 82,
      delta: 10.2,
      theta: 4.85,
      vega: -6.2,
      gamma: -0.015,
      breakevens: [113.30],
      signalScore: 94,
      signalTag: 'HIGH_IV_RANK',
      sector: 'TECH',
      earningsDate: getExpDate(19),
      earningsBeforeExp: true,
      technicalContext: 'Strong support confirmed at $112 key moving average. Elevated IV rank at 78th percentile gives high premium buffer.',
      aiAnalysis: 'High probability bullish setup. NVDA has strong institutional bids near $115. Selling the 16-delta put capitalizes on high volatility rank, allowing a 11.7% downside cushion before reaching breakeven.'
    },

    // 2. SPY Iron Condor
    {
      id: 'sig-spy-ic-02',
      symbol: 'SPY',
      companyName: 'SPDR S&P 500 ETF Trust',
      underlyingPrice: 545.20,
      priceChange24h: -2.45,
      priceChangePercent: -0.45,
      iv: 21.2,
      ivRank: 68,
      ivPercentile: 71,
      strategy: 'IRON_CONDOR',
      expirationDate: getExpDate(42),
      dte: 42,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 520, delta: -0.14, iv: 22.1, bid: 3.40, ask: 3.50 },
        { id: 'leg-2', type: 'PUT', action: 'BUY', strike: 510, delta: -0.07, iv: 23.8, bid: 1.75, ask: 1.85 },
        { id: 'leg-3', type: 'CALL', action: 'SELL', strike: 565, delta: 0.15, iv: 19.5, bid: 3.10, ask: 3.20 },
        { id: 'leg-4', type: 'CALL', action: 'BUY', strike: 575, delta: 0.06, iv: 18.2, bid: 1.25, ask: 1.35 },
      ],
      netCredit: 3.40, // $340
      maxRisk: 6.60, // $10 width - $3.40 = $6.60 ($660)
      returnOnCapital: 51.5,
      annualizedRoc: 447.8,
      pop: 76,
      delta: -1.2,
      theta: 8.10,
      vega: -14.5,
      gamma: -0.022,
      breakevens: [516.60, 568.40],
      signalScore: 92,
      signalTag: 'DELTA_NEUTRAL',
      sector: 'INDEX_ETF',
      earningsBeforeExp: false,
      technicalContext: 'SPY trading within defined 525-560 consolidation range. Theta decay sweet spot at 42 DTE.',
      aiAnalysis: 'Tastytrade classic setup. Delta neutral iron condor collecting $3.40 credit on $10 wide wings. Yields 51.5% Return on Capital with 76% probability of success. Close at 50% max profit ($1.70).'
    },

    // 3. TSLA Cash-Secured Put
    {
      id: 'sig-tsla-csp-03',
      symbol: 'TSLA',
      companyName: 'Tesla Inc',
      underlyingPrice: 215.80,
      priceChange24h: -8.50,
      priceChangePercent: -3.80,
      iv: 68.1,
      ivRank: 89,
      ivPercentile: 91,
      strategy: 'CASH_SECURED_PUT',
      expirationDate: getExpDate(35),
      dte: 35,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 190, delta: -0.18, iv: 71.4, bid: 6.20, ask: 6.40 },
      ],
      netCredit: 6.30, // $630
      maxRisk: 183.70, // Strike - Credit ($18,370 cash required)
      returnOnCapital: 3.43, // 3.43% for 35 days (35.8% annualized cash return)
      annualizedRoc: 35.8,
      pop: 81,
      delta: 18.0,
      theta: 12.40,
      vega: -18.2,
      gamma: -0.038,
      breakevens: [183.70],
      signalScore: 96,
      signalTag: 'HIGH_IV_RANK',
      sector: 'CONSUMER',
      earningsDate: getExpDate(65),
      earningsBeforeExp: false,
      technicalContext: 'Extremely high IV Rank (89th percentile) following sharp pullback. 190 strike sits below 200-day EMA support.',
      aiAnalysis: 'Ideal Wheel Strategy candidate! Massive IV rank allows selling $190 strike put for $6.30 credit ($630/contract). Cost basis if assigned is $183.70, representing a 14.8% discount from current price.'
    },

    // 4. AMD Call Credit Spread
    {
      id: 'sig-amd-ccs-04',
      symbol: 'AMD',
      companyName: 'Advanced Micro Devices',
      underlyingPrice: 142.30,
      priceChange24h: -2.75,
      priceChangePercent: -1.90,
      iv: 58.6,
      ivRank: 81,
      ivPercentile: 84,
      strategy: 'CALL_CREDIT_SPREAD',
      expirationDate: getExpDate(45),
      dte: 45,
      legs: [
        { id: 'leg-1', type: 'CALL', action: 'SELL', strike: 160, delta: 0.18, iv: 57.2, bid: 3.10, ask: 3.25 },
        { id: 'leg-2', type: 'CALL', action: 'BUY', strike: 170, delta: 0.08, iv: 55.4, bid: 1.25, ask: 1.35 },
      ],
      netCredit: 1.85, // $185
      maxRisk: 8.15, // $815
      returnOnCapital: 22.7,
      annualizedRoc: 184.1,
      pop: 80,
      delta: -10.0,
      theta: 3.60,
      vega: -5.4,
      gamma: -0.012,
      breakevens: [161.85],
      signalScore: 88,
      signalTag: 'STRONG_SELL',
      sector: 'TECH',
      earningsDate: getExpDate(12),
      earningsBeforeExp: true,
      technicalContext: 'Bearish technical divergence at $155 resistance. 160 Call strike provides a 12.4% upside buffer.',
      aiAnalysis: 'Bear call spread taking advantage of overhead resistance and elevated IV rank. Net credit $1.85 gives 80% win probability with capped downside risk.'
    },

    // 5. COIN Jade Lizard
    {
      id: 'sig-coin-jl-05',
      symbol: 'COIN',
      companyName: 'Coinbase Global Inc',
      underlyingPrice: 218.70,
      priceChange24h: 11.60,
      priceChangePercent: 5.60,
      iv: 84.2,
      ivRank: 92,
      ivPercentile: 94,
      strategy: 'JADE_LIZARD',
      expirationDate: getExpDate(32),
      dte: 32,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 185, delta: -0.17, iv: 88.0, bid: 7.50, ask: 7.70 },
        { id: 'leg-2', type: 'CALL', action: 'SELL', strike: 245, delta: 0.22, iv: 82.1, bid: 6.80, ask: 7.00 },
        { id: 'leg-3', type: 'CALL', action: 'BUY', strike: 255, delta: 0.12, iv: 80.5, bid: 3.80, ask: 4.00 },
      ],
      netCredit: 10.50, // $1050 (Higher total credit than call spread width $10, eliminating upside risk!)
      maxRisk: 174.50, // Downside max risk if stock goes to 0 (Strike 185 - 10.50)
      returnOnCapital: 6.02,
      annualizedRoc: 68.6,
      pop: 83,
      delta: 5.2,
      theta: 18.50,
      vega: -24.8,
      gamma: -0.045,
      breakevens: [174.50],
      signalScore: 97,
      signalTag: 'HIGH_IV_RANK',
      sector: 'CRYPTO_ETF',
      earningsDate: getExpDate(85),
      earningsBeforeExp: false,
      technicalContext: 'Extreme IV Rank 92! Jade Lizard setup collects $10.50 total net credit against a $10 wide call spread, completely eliminating upside risk.',
      aiAnalysis: 'Master-level option selling signal! Because Total Net Credit ($10.50) exceeds Call Spread Width ($10.00), you cannot lose if COIN skyrockets. You only have downside risk below $174.50 (20% below market price).'
    },

    // 6. QQQ Short Strangle
    {
      id: 'sig-qqq-strangle-06',
      symbol: 'QQQ',
      companyName: 'Invesco QQQ Trust',
      underlyingPrice: 472.50,
      priceChange24h: -4.05,
      priceChangePercent: -0.85,
      iv: 26.8,
      ivRank: 62,
      ivPercentile: 65,
      strategy: 'SHORT_STRANGLE',
      expirationDate: getExpDate(40),
      dte: 40,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 440, delta: -0.12, iv: 28.5, bid: 3.80, ask: 3.90 },
        { id: 'leg-2', type: 'CALL', action: 'SELL', strike: 505, delta: 0.11, iv: 25.1, bid: 3.40, ask: 3.50 },
      ],
      netCredit: 7.20, // $720
      maxRisk: 94.50, // Margin requirement approx 20% underlying - credit
      returnOnCapital: 7.62,
      annualizedRoc: 69.5,
      pop: 79,
      delta: -1.0,
      theta: 14.20,
      vega: -22.1,
      gamma: -0.028,
      breakevens: [432.80, 512.20],
      signalScore: 90,
      signalTag: 'HIGH_POP',
      sector: 'INDEX_ETF',
      earningsBeforeExp: false,
      technicalContext: '12-delta strangle on QQQ. Collects $7.20 credit with a huge $80 price corridor ($432.80 to $512.20 breakevens).',
      aiAnalysis: 'High probability undefined risk strangle for margin-efficient accounts. Collects solid $7.20 premium. Manage at 50% max profit ($3.60) or 21 DTE.'
    },

    // 7. AAPL Covered Call / Wheel
    {
      id: 'sig-aapl-cc-07',
      symbol: 'AAPL',
      companyName: 'Apple Inc',
      underlyingPrice: 224.10,
      priceChange24h: 1.35,
      priceChangePercent: 0.60,
      iv: 31.5,
      ivRank: 58,
      ivPercentile: 60,
      strategy: 'COVERED_CALL',
      expirationDate: getExpDate(30),
      dte: 30,
      legs: [
        { id: 'leg-1', type: 'CALL', action: 'SELL', strike: 235, delta: 0.22, iv: 30.2, bid: 3.20, ask: 3.30 },
      ],
      netCredit: 3.25, // $325
      maxRisk: 220.85, // Underlying cost minus credit ($22,085)
      returnOnCapital: 1.47, // 1.47% monthly yield + upside to $235 strike (6.3% total return max)
      annualizedRoc: 17.9,
      pop: 78,
      delta: 78.0, // 100 shares delta minus 22 short call delta
      theta: 7.50,
      vega: -11.2,
      gamma: -0.020,
      breakevens: [220.85],
      signalScore: 85,
      signalTag: 'HIGH_POP',
      sector: 'TECH',
      earningsDate: getExpDate(84),
      earningsBeforeExp: false,
      technicalContext: 'Sell 22-delta OTM call on long shares. Yields 1.47% monthly cash flow plus 4.8% capital appreciation potential.',
      aiAnalysis: 'Solid income generation setup for Apple share owners. Collect $3.25/share ($325 per 100 shares). Max upside profit capped at $1,415 per contract if called away at $235.'
    },

    // 8. IWM Put Credit Spread
    {
      id: 'sig-iwm-pcs-08',
      symbol: 'IWM',
      companyName: 'iShares Russell 2000 ETF',
      underlyingPrice: 210.30,
      priceChange24h: -2.55,
      priceChangePercent: -1.20,
      iv: 30.5,
      ivRank: 66,
      ivPercentile: 69,
      strategy: 'PUT_CREDIT_SPREAD',
      expirationDate: getExpDate(44),
      dte: 44,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 198, delta: -0.16, iv: 32.0, bid: 2.15, ask: 2.25 },
        { id: 'leg-2', type: 'PUT', action: 'BUY', strike: 190, delta: -0.06, iv: 34.5, bid: 0.85, ask: 0.95 },
      ],
      netCredit: 1.30, // $130
      maxRisk: 6.70, // $670
      returnOnCapital: 19.4,
      annualizedRoc: 161.0,
      pop: 81,
      delta: 10.0,
      theta: 2.90,
      vega: -4.8,
      gamma: -0.014,
      breakevens: [196.70],
      signalScore: 89,
      signalTag: 'HIGH_IV_RANK',
      sector: 'INDEX_ETF',
      earningsBeforeExp: false,
      technicalContext: 'Small cap index sitting at key structural trendline support. IV rank elevated at 66.',
      aiAnalysis: 'Bull put spread on Russell 2000 ETF. 16-delta short put strike at 198 sits well below recent swing low.'
    }
  ];

  return signals;
}

export const INITIAL_SAVED_POSITIONS: SavedPosition[] = [
  {
    id: 'pos-1',
    signal: {
      id: 'sig-spy-ic-02',
      symbol: 'SPY',
      companyName: 'SPDR S&P 500 ETF Trust',
      underlyingPrice: 545.20,
      priceChange24h: -2.45,
      priceChangePercent: -0.45,
      iv: 21.2,
      ivRank: 68,
      ivPercentile: 71,
      strategy: 'IRON_CONDOR',
      expirationDate: new Date(Date.now() + 24 * 86400000).toISOString().split('T')[0],
      dte: 24,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 520, delta: -0.08, iv: 22.1, bid: 1.10, ask: 1.20 },
        { id: 'leg-2', type: 'PUT', action: 'BUY', strike: 510, delta: -0.02, iv: 23.8, bid: 0.40, ask: 0.45 },
        { id: 'leg-3', type: 'CALL', action: 'SELL', strike: 565, delta: 0.07, iv: 19.5, bid: 0.90, ask: 0.95 },
        { id: 'leg-4', type: 'CALL', action: 'BUY', strike: 575, delta: 0.02, iv: 18.2, bid: 0.25, ask: 0.30 },
      ],
      netCredit: 3.40,
      maxRisk: 6.60,
      returnOnCapital: 51.5,
      annualizedRoc: 447.8,
      pop: 88,
      delta: -0.5,
      theta: 12.4,
      vega: -8.2,
      gamma: -0.01,
      breakevens: [516.60, 568.40],
      signalScore: 92,
      signalTag: 'DELTA_NEUTRAL',
      sector: 'INDEX_ETF',
      earningsBeforeExp: false,
      technicalContext: 'Open position decaying rapidly towards 50% max profit target.'
    },
    entryDate: '2026-07-20',
    entryPrice: 3.40, // $340
    currentMarketValue: 1.35, // $135 to close
    contracts: 2,
    status: 'OPEN',
    targetProfitPercent: 50,
    stopLossPercent: 200,
    pnl: 410.00, // ($3.40 - $1.35) * 100 * 2 = $410 profit
    pnlPercent: 60.2, // 60.2% of max profit reached!
    notes: 'Alert: Exceeded 50% max profit target! Ready to close or let decay further.'
  },
  {
    id: 'pos-2',
    signal: {
      id: 'sig-nvda-pcs-01',
      symbol: 'NVDA',
      companyName: 'NVIDIA Corporation',
      underlyingPrice: 128.40,
      priceChange24h: 2.70,
      priceChangePercent: 2.15,
      iv: 52.4,
      ivRank: 78,
      ivPercentile: 82,
      strategy: 'PUT_CREDIT_SPREAD',
      expirationDate: new Date(Date.now() + 31 * 86400000).toISOString().split('T')[0],
      dte: 31,
      legs: [
        { id: 'leg-1', type: 'PUT', action: 'SELL', strike: 115, delta: -0.14, iv: 54.1, bid: 1.90, ask: 2.00 },
        { id: 'leg-2', type: 'PUT', action: 'BUY', strike: 105, delta: -0.05, iv: 58.2, bid: 0.70, ask: 0.80 },
      ],
      netCredit: 1.70,
      maxRisk: 8.30,
      returnOnCapital: 20.48,
      annualizedRoc: 196.6,
      pop: 85,
      delta: 8.5,
      theta: 5.60,
      vega: -4.5,
      gamma: -0.01,
      breakevens: [113.30],
      signalScore: 94,
      signalTag: 'HIGH_IV_RANK',
      sector: 'TECH',
      earningsBeforeExp: true,
      technicalContext: 'Bullish bounce off $122.'
    },
    entryDate: '2026-08-01',
    entryPrice: 1.70,
    currentMarketValue: 1.20,
    contracts: 3,
    status: 'OPEN',
    targetProfitPercent: 50,
    stopLossPercent: 200,
    pnl: 150.00, // ($1.70 - $1.20) * 100 * 3 = $150
    pnlPercent: 29.4,
    notes: 'P/L on track. Monitor IV crush ahead of earnings.'
  }
];

export function calculatePayoffData(signal: TradeSignal) {
  const currentPrice = signal.underlyingPrice;
  const range = currentPrice * 0.25; // +-25% range
  const minPrice = Math.max(1, Math.floor((currentPrice - range) / 5) * 5);
  const maxPrice = Math.ceil((currentPrice + range) / 5) * 5;
  const step = Math.max(1, (maxPrice - minPrice) / 50);

  const points = [];

  for (let p = minPrice; p <= maxPrice; p += step) {
    let pnlAtExp = 0;

    // Calculate P/L at expiration for each leg
    for (const leg of signal.legs) {
      if (leg.type === 'CALL') {
        const intrinsicValue = Math.max(0, p - leg.strike);
        if (leg.action === 'SELL') {
          pnlAtExp += (leg.bid - intrinsicValue);
        } else {
          pnlAtExp += (intrinsicValue - leg.ask);
        }
      } else { // PUT
        const intrinsicValue = Math.max(0, leg.strike - p);
        if (leg.action === 'SELL') {
          pnlAtExp += (leg.bid - intrinsicValue);
        } else {
          pnlAtExp += (intrinsicValue - leg.ask);
        }
      }
    }

    // Convert to $ per contract (x100)
    pnlAtExp = Math.round(pnlAtExp * 100);

    // Estimate T+0 (midpoint DTE curve approximation with normal distribution decay)
    const priceDiffPct = (p - currentPrice) / currentPrice;
    const estMidpointPnl = Math.round(pnlAtExp * 0.65 - (Math.pow(priceDiffPct, 2) * currentPrice * 10));

    points.push({
      price: Math.round(p * 100) / 100,
      pnlAtExp,
      estMidpointPnl,
      isCurrentPrice: Math.abs(p - currentPrice) < step / 2
    });
  }

  return points;
}
