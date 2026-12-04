import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react';
import { AdSenseSlot } from './AdSenseSlot';
import { ScrollReveal } from './MotionPrimitives';

type InstrumentKey =
  | 'EUR/USD'
  | 'GBP/USD'
  | 'USD/JPY'
  | 'GBP/JPY'
  | 'XAU/USD'
  | 'US100';

interface InstrumentSpec {
  label: string;
  unitLabel: string;
  pipDefinition: string;
  isJpyQuote: boolean;
  fixedPipValuePerStdLot?: number;
}

const INSTRUMENTS: Record<InstrumentKey, InstrumentSpec> = {
  'EUR/USD': {
    label: 'EUR/USD (Euro / US Dollar)',
    unitLabel: 'Pips',
    pipDefinition: '1 pip = 0.0001 · $10.00 / pip per 1.00 Standard Lot',
    isJpyQuote: false,
    fixedPipValuePerStdLot: 10,
  },
  'GBP/USD': {
    label: 'GBP/USD (British Pound / US Dollar)',
    unitLabel: 'Pips',
    pipDefinition: '1 pip = 0.0001 · $10.00 / pip per 1.00 Standard Lot',
    isJpyQuote: false,
    fixedPipValuePerStdLot: 10,
  },
  'USD/JPY': {
    label: 'USD/JPY (US Dollar / Japanese Yen)',
    unitLabel: 'Pips',
    pipDefinition: '1 pip = 0.01 · Pip value scales with live USD/JPY rate',
    isJpyQuote: true,
  },
  'GBP/JPY': {
    label: 'GBP/JPY (British Pound / Japanese Yen)',
    unitLabel: 'Pips',
    pipDefinition: '1 pip = 0.01 · Pip value scales with live USD/JPY rate',
    isJpyQuote: true,
  },
  'XAU/USD': {
    label: 'XAU/USD (Gold Spot · 100 oz)',
    unitLabel: 'Pips ($0.10)',
    pipDefinition: '1 pip = $0.10 move · $10.00 / pip per 1.00 Standard Lot (100 oz)',
    isJpyQuote: false,
    fixedPipValuePerStdLot: 10,
  },
  US100: {
    label: 'US100 (NASDAQ 100 Index)',
    unitLabel: 'Points',
    pipDefinition: '1 point = 1.00 index unit · $1.00 / point per 1.00 Standard Lot',
    isJpyQuote: false,
    fixedPipValuePerStdLot: 1,
  },
};

function getPipValuePerStdLot(instrument: InstrumentKey, usdJpyRate: number): number {
  const spec = INSTRUMENTS[instrument];
  if (!spec.isJpyQuote) {
    return spec.fixedPipValuePerStdLot ?? 10;
  }
  const safeRate = usdJpyRate > 10 ? usdJpyRate : 150;
  // 1 pip = 0.01 JPY on 100,000 units = 1,000 JPY / USDJPY rate
  return 1000 / safeRate;
}

export interface LotSizeCalculatorCardProps {
  title?: string;
  subtitle?: string;
  defaultBalance?: string;
  defaultRisk?: string;
  defaultInstrument?: InstrumentKey;
}

export function LotSizeCalculatorCard({
  title = '1. Lot Size Calculator',
  subtitle,
  defaultBalance = '10000',
  defaultRisk = '1',
  defaultInstrument = 'EUR/USD',
}: LotSizeCalculatorCardProps) {
  const [lotInstrument, setLotInstrument] = useState<InstrumentKey>(defaultInstrument);
  const [accountBalance, setAccountBalance] = useState<string>(defaultBalance);
  const [riskPercent, setRiskPercent] = useState<string>(defaultRisk);
  const [stopLossPips, setStopLossPips] = useState<string>('20');
  const [usdJpyRate, setUsdJpyRate] = useState<string>('150.00');

  const balanceNum = Math.max(0, Number(accountBalance) || 0);
  const riskNum = Math.max(0, Number(riskPercent) || 0);
  const slNum = Math.max(0.01, Number(stopLossPips) || 0);
  const jpyNum = Math.max(10, Number(usdJpyRate) || 150);

  const dollarAtRisk = balanceNum * (riskNum / 100);
  const pipValStd = getPipValuePerStdLot(lotInstrument, jpyNum);
  const standardLots = slNum > 0 ? dollarAtRisk / (slNum * pipValStd) : 0;
  const miniLots = standardLots * 10;
  const microLots = standardLots * 100;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-9 h-9 rounded-lg bg-[#0077B6] text-white flex items-center justify-center shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#0A0A0A]">{title}</h2>
          <p className="text-xs text-slate-500">
            {subtitle || INSTRUMENTS[lotInstrument].pipDefinition}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Inputs */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
              Instrument
            </label>
            <select
              value={lotInstrument}
              onChange={(e) => setLotInstrument(e.target.value as InstrumentKey)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#0077B6]"
            >
              {(Object.keys(INSTRUMENTS) as InstrumentKey[]).map((key) => (
                <option key={key} value={key}>
                  {INSTRUMENTS[key].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
              Account Balance (USD $)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={accountBalance}
              onChange={(e) => setAccountBalance(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
            />
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {(['1000', '5000', '10000', '25000', '50000', '100000'] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAccountBalance(preset)}
                  className={`px-2 py-0.5 text-[10px] font-mono font-semibold rounded border transition-colors cursor-pointer ${
                    accountBalance === preset
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  ${Number(preset) >= 1000 ? `${Number(preset) / 1000}k` : preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
              Risk Percentage (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={riskPercent}
              onChange={(e) => setRiskPercent(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
            />
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {(['0.5', '1', '1.5', '2'] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRiskPercent(preset)}
                  className={`px-2.5 py-1 text-[11px] font-mono font-semibold rounded-md border transition-colors cursor-pointer ${
                    riskPercent === preset
                      ? 'bg-[#0077B6] text-white border-[#0077B6]'
                      : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
              Stop Loss ({INSTRUMENTS[lotInstrument].unitLabel})
            </label>
            <input
              type="number"
              min="0.1"
              step="any"
              value={stopLossPips}
              onChange={(e) => setStopLossPips(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
            />
          </div>

          {INSTRUMENTS[lotInstrument].isJpyQuote && (
            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Current USD/JPY Rate
              </label>
              <input
                type="number"
                min="50"
                step="0.01"
                value={usdJpyRate}
                onChange={(e) => setUsdJpyRate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
              />
            </div>
          )}
        </div>

        {/* Outputs */}
        <div className="lg:col-span-5 bg-[#0A0A0A] text-white rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="text-xs text-slate-400">Dollar Amount at Risk</span>
            <span className="text-2xl font-extrabold font-mono text-[#00A8E8] tabular-nums">
              ${dollarAtRisk.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <motion.div whileHover={{ y: -2 }} className="bg-white/5 border border-white/10 rounded-xl p-3">
              <p className="text-[11px] text-slate-400">Standard Lots</p>
              <p className="text-xl font-extrabold font-mono text-white mt-1 tabular-nums">
                {standardLots.toFixed(2)}
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} className="bg-white/5 border border-white/10 rounded-xl p-3">
              <p className="text-[11px] text-slate-400">Mini Lots</p>
              <p className="text-xl font-extrabold font-mono text-white mt-1 tabular-nums">
                {miniLots.toFixed(2)}
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} className="bg-white/5 border border-white/10 rounded-xl p-3">
              <p className="text-[11px] text-slate-400">Micro Lots</p>
              <p className="text-xl font-extrabold font-mono text-white mt-1 tabular-nums">
                {microLots.toFixed(1)}
              </p>
            </motion.div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Enter <strong className="text-white font-mono">{standardLots.toFixed(2)}</strong> lots in MT4 / MT5 / cTrader so a {stopLossPips}-{INSTRUMENTS[lotInstrument].unitLabel.toLowerCase()} Stop Loss loses at most ${dollarAtRisk.toFixed(2)}.
          </p>
        </div>
      </div>
    </div>
  );
}

export function CalculatorSection() {
  // Pips & Points Value Calculator state
  const [pipInstrument, setPipInstrument] = useState<InstrumentKey>('XAU/USD');
  const [positionLots, setPositionLots] = useState<string>('0.50');
  const [pipsMoved, setPipsMoved] = useState<string>('40');
  const [directionOutcome, setDirectionOutcome] = useState<'profit' | 'loss'>('profit');
  const [usdJpyRate, setUsdJpyRate] = useState<string>('150.00');

  // Pips & Points Math
  const jpyNum = Math.max(10, Number(usdJpyRate) || 150);
  const lotsNum = Math.max(0, Number(positionLots) || 0);
  const movedNum = Math.max(0, Number(pipsMoved) || 0);
  const valuePerPip = lotsNum * getPipValuePerStdLot(pipInstrument, jpyNum);
  const totalPnl = valuePerPip * movedNum * (directionOutcome === 'profit' ? 1 : -1);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Page Header */}
      <ScrollReveal className="pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#0077B6] mb-1">
          Precision Risk Management Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
          Lot Size &amp; Pips Calculators
        </h1>
        <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
          Never guess your lot size. Calculate exact Standard, Mini, and Micro lots across Forex pairs, Gold (XAU/USD), and NASDAQ (US100) before executing a single order.
        </p>
      </ScrollReveal>

      {/* Calculator 1: Lot Size Calculator */}
      <ScrollReveal delay={0.05}>
        <LotSizeCalculatorCard title="1. Lot Size Calculator" />
      </ScrollReveal>

      {/* Google AdSense Placement Between Calculator Tools */}
      <ScrollReveal>
        <AdSenseSlot
          slotId="7450953794"
          format="auto"
          label="fx_kelvin"
        />
      </ScrollReveal>

      {/* Calculator 2: Pips & Points Value Calculator */}
      <ScrollReveal delay={0.05} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-9 h-9 rounded-lg bg-[#0A0A0A] text-white flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-[#00A8E8]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0A0A0A]">
              2. Pips &amp; Points Value Calculator
            </h2>
            <p className="text-xs text-slate-500">
              {INSTRUMENTS[pipInstrument].pipDefinition}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Instrument
              </label>
              <select
                value={pipInstrument}
                onChange={(e) => setPipInstrument(e.target.value as InstrumentKey)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#0077B6]"
              >
                {(['EUR/USD', 'GBP/USD', 'USD/JPY', 'XAU/USD', 'US100'] as InstrumentKey[]).map(
                  (key) => (
                    <option key={key} value={key}>
                      {INSTRUMENTS[key].label}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Position Size (Standard Lots)
              </label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={positionLots}
                onChange={(e) => setPositionLots(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Number of {INSTRUMENTS[pipInstrument].unitLabel} Moved
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={pipsMoved}
                onChange={(e) => setPipsMoved(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Outcome Direction
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg">
                <button
                  type="button"
                  onClick={() => setDirectionOutcome('profit')}
                  className={`py-2 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 cursor-pointer ${
                    directionOutcome === 'profit'
                      ? 'bg-[#0077B6] text-white'
                      : 'text-slate-600'
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Profit (+)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDirectionOutcome('loss')}
                  className={`py-2 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 cursor-pointer ${
                    directionOutcome === 'loss'
                      ? 'bg-red-600 text-white'
                      : 'text-slate-600'
                  }`}
                >
                  <TrendingDown className="w-3.5 h-3.5" />
                  <span>Loss (-)</span>
                </button>
              </div>
            </div>

            {INSTRUMENTS[pipInstrument].isJpyQuote && (
              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                  Current USD/JPY Rate
                </label>
                <input
                  type="number"
                  min="50"
                  step="0.01"
                  value={usdJpyRate}
                  onChange={(e) => setUsdJpyRate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <span className="text-xs font-medium text-slate-600">
                Value per {pipInstrument === 'US100' ? 'Point' : 'Pip'}
              </span>
              <span className="text-2xl font-extrabold font-mono text-[#0A0A0A] tabular-nums">
                ${valuePerPip.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-600">
                Total {directionOutcome === 'profit' ? 'Profit' : 'Loss'} ({pipsMoved}{' '}
                {INSTRUMENTS[pipInstrument].unitLabel})
              </p>
              <p
                className={`text-3xl font-extrabold font-mono mt-1 tabular-nums ${
                  totalPnl >= 0 ? 'text-[#0077B6]' : 'text-red-600'
                }`}
              >
                {totalPnl >= 0 ? '+' : '-'}$
                {Math.abs(totalPnl).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
