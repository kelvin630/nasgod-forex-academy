export interface PartnerConfig {
  partnerCode: string;
  partnerLink: string;
  officialFallbackUrl: string;
}

/**
 * XM Broker Partnership Configuration
 */
export const XM_PARTNER_CONFIG: PartnerConfig = {
  partnerCode: 'RAFII27KY',
  partnerLink: 'https://www.xmglobal.com/referral?token=-A6gIQNBhT_6O7RoPXB2AQ',
  officialFallbackUrl: 'https://www.xm.com',
};

/**
 * TradingView Partnership Configuration
 * Note: MetaTrader 5 (MT5) uses official MetaQuotes downloads with no partnership link.
 */
export const TRADINGVIEW_PARTNER_CONFIG = {
  partnerLink: 'https://www.tradingview.com/pricing/?share_your_love=iamkelvinamissah',
  officialFallbackUrl: 'https://www.tradingview.com',
};

export interface Mt5DownloadPlatform {
  id: 'android' | 'ios' | 'windows' | 'macos';
  group: 'mobile' | 'desktop';
  name: string;
  publisher: string;
  url: string;
  notes: string;
}

export const MT5_OFFICIAL_DOWNLOADS: Mt5DownloadPlatform[] = [
  {
    id: 'android',
    group: 'mobile',
    name: 'MT5 for Android (Google Play)',
    publisher: 'MetaQuotes Software Corp.',
    url: 'https://play.google.com/store/apps/details?id=net.metaquotes.metatrader5',
    notes: 'Verify the developer is MetaQuotes Software Corp. before installing.',
  },
  {
    id: 'ios',
    group: 'mobile',
    name: 'MT5 for iPhone / iPad (App Store)',
    publisher: 'MetaQuotes Software Corp.',
    url: 'https://apps.apple.com/app/metatrader-5/id413251709',
    notes: 'Works on iOS 14+ with full one-click order execution and push alerts.',
  },
  {
    id: 'windows',
    group: 'desktop',
    name: 'MT5 for Windows (Official Installer)',
    publisher: 'MetaQuotes Ltd.',
    url: 'https://download.mql5.com/cdn/web/metaquotes.software.corp/mt5/mt5setup.exe',
    notes: 'Lightweight Windows desktop terminal with fast hotkey order placement.',
  },
  {
    id: 'macos',
    group: 'desktop',
    name: 'MT5 for macOS (Official Installer)',
    publisher: 'MetaQuotes Ltd.',
    url: 'https://download.mql5.com/cdn/web/metaquotes.software.corp/mt5/MetaTrader5.pkg.zip',
    notes: 'Native Apple Silicon & Intel support—no Windows emulator required.',
  },
];

export const XM_TO_MT5_STEPS = [
  {
    step: '01',
    title: 'Open Your XM Trading Account & Pick MT5',
    detail:
      'Open your XM account using the official NASGOD XM referral link (or enter Partner Code RAFII27KY during registration). During account configuration, set Trading Platform to MT5 (MetaTrader 5), pick Standard or Ultra Low account type, and select USD as base currency.',
  },
  {
    step: '02',
    title: 'Copy Your 3 XM MT5 Login Credentials',
    detail:
      'Inside your XM Members Area (or your welcome email), open Account Information and note three exact items: your Numeric MT5 Login ID, your exact Broker Server (e.g. XMGlobal-MT5 or XMGlobal-MT5 3), and your MT5 Trading Password.',
  },
  {
    step: '03',
    title: 'Search "XM Global" Inside MetaTrader 5',
    detail:
      'Open MetaTrader 5 → tap Settings / Manage Accounts (+) on mobile, or File → Login to Trade Account on desktop. Type "XMGlobal" in the broker search bar and select XM Global Limited.',
  },
  {
    step: '04',
    title: 'Select Exact Server, Sign In & Verify Live Quotes',
    detail:
      'Choose the exact XMGlobal-MT5 server number shown in your XM dashboard, enter your MT5 Login ID and Trading Password, then tap Login. Confirm live price ticks appear in Quotes and your account balance shows in the Trade tab.',
  },
];

export const TRADINGVIEW_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Open TradingView via NASGOD Referral Link',
    detail:
      'Launch TradingView using the official NASGOD referral link below (the free tier works great for Pure Price Action) and click Products → Supercharts to load a full-screen interactive market canvas.',
  },
  {
    step: '02',
    title: 'Build a Focused NASGOD Watchlist',
    detail:
      'Click the Watchlist icon on the top-right (+) and add only clean liquid pairs: XAUUSD (Gold), US100 / NDX (NASDAQ), EURUSD, GBPUSD, USDJPY, and GBPJPY. Remove noisy default stocks.',
  },
  {
    step: '03',
    title: 'Keep Charts 100% Naked (Zero Lagging Indicators)',
    detail:
      'Delete volume bars or moving averages if loaded by default. Pure Price Action relies strictly on clean Japanese candlesticks, Swing Highs/Lows, and Supply/Demand zones.',
  },
  {
    step: '04',
    title: 'Star Top-Down Timeframes (D1 → H4 → H1 → M15)',
    detail:
      'Click the timeframe dropdown at the top-left and click the Star icon beside D1, H4, H1, and M15 so you can flip between trend bias and sniper entry timing in one click.',
  },
  {
    step: '05',
    title: 'Use the 4 Core Drawing Tools & Long/Short R:R Box',
    detail:
      'Use Horizontal Line (Alt + H) for Key Support/Resistance, Rectangle for Order Blocks & Demand/Supply, Trendline (Alt + T) for BOS/CHoCH, and the Long/Short Position tool to verify 1:3 R:R before placing your lot size on MT5.',
  },
  {
    step: '06',
    title: 'Set Price Alerts & Test with AIchart Analyser',
    detail:
      'Press Alt + A at your key zone to get phone/desktop alerts when price arrives. Take a clean screenshot via the Camera icon (top-right) and upload it to AIchart Analyser on NASGOD Academy.',
  },
];

export const TRADINGVIEW_SHORTCUTS = [
  { keyCombo: 'Alt + H', action: 'Place Horizontal Support / Resistance Line' },
  { keyCombo: 'Alt + T', action: 'Draw Trendline / BOS Structure Line' },
  { keyCombo: 'Alt + A', action: 'Create Price Alert at Key Level' },
  { keyCombo: 'Alt + R', action: 'Reset Chart Scale & Price Axis' },
  { keyCombo: 'Ctrl / Cmd + Z', action: 'Undo Last Drawing or Zone' },
];
