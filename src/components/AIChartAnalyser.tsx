import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Upload,
  CandlestickChart,
  TrendingUp,
  TrendingDown,
  Minus,
  ShieldAlert,
  Layers,
  Target,
  Activity,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { ChartAnalysisResult } from '../types/academy';
import { EASE_EXPO, ScrollReveal } from './MotionPrimitives';

const TIMEFRAMES = ['M15', 'H1', 'H4', 'D1'] as const;
const SESSIONS = ['London', 'New York', 'Asian'] as const;
const INSTRUMENTS = [
  'Auto-Detect',
  'XAU/USD (Gold)',
  'US100 (NASDAQ)',
  'EUR/USD',
  'GBP/USD',
  'USD/JPY',
  'GBP/JPY',
];

function generateSampleChartDataUrl(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Clean white chart backdrop
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 960, 540);

  // Subtle grid
  ctx.strokeStyle = '#F1F5F9';
  ctx.lineWidth = 1;
  for (let y = 60; y < 500; y += 55) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(880, y);
    ctx.stroke();
  }
  for (let x = 60; x < 880; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 40);
    ctx.lineTo(x, 490);
    ctx.stroke();
  }

  // Header label
  ctx.fillStyle = '#0A0A0A';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('XAU/USD · H1 · Pure Price Action Chart', 48, 32);

  // Demand / Support zone box
  ctx.fillStyle = 'rgba(0, 119, 182, 0.10)';
  ctx.fillRect(48, 355, 810, 52);
  ctx.strokeStyle = 'rgba(0, 119, 182, 0.35)';
  ctx.strokeRect(48, 355, 810, 52);
  ctx.fillStyle = '#0077B6';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('H1 DEMAND / SUPPORT ZONE (2632.00 - 2636.50)', 60, 348);

  // Resistance / Liquidity target
  ctx.strokeStyle = '#DC2626';
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(48, 130);
  ctx.lineTo(860, 130);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#DC2626';
  ctx.fillText('BSL / RESISTANCE LIQUIDITY (2668.00)', 60, 122);

  // Candlesticks: [openY, closeY, highY, lowY] (smaller Y = higher price)
  const candles: [number, number, number, number][] = [
    [330, 305, 295, 340],
    [305, 275, 268, 312],
    [275, 240, 232, 282],
    [240, 210, 198, 250],
    [210, 165, 145, 218],
    [165, 195, 152, 205],
    [195, 235, 188, 245],
    [235, 270, 228, 280],
    [270, 312, 264, 322],
    [312, 348, 305, 356],
    [348, 382, 340, 392],
    // Liquidity sweep wick below zone then bullish close back inside
    [382, 362, 356, 428],
    // Bullish displacement + BOS
    [362, 315, 308, 368],
    [315, 272, 265, 320],
    [272, 245, 236, 280],
    [245, 215, 204, 252],
    [215, 188, 178, 224],
    [188, 208, 182, 218],
    [208, 172, 164, 214],
  ];

  candles.forEach((c, idx) => {
    const x = 80 + idx * 40;
    const [openY, closeY, highY, lowY] = c;
    const isBull = closeY < openY;
    ctx.strokeStyle = isBull ? '#0077B6' : '#0A0A0A';
    ctx.fillStyle = isBull ? '#0077B6' : '#0A0A0A';
    ctx.lineWidth = 2;

    // Wick
    ctx.beginPath();
    ctx.moveTo(x, highY);
    ctx.lineTo(x, lowY);
    ctx.stroke();

    // Body
    const top = Math.min(openY, closeY);
    const height = Math.max(4, Math.abs(closeY - openY));
    ctx.fillRect(x - 10, top, 20, height);
  });

  // Price axis on right
  ctx.fillStyle = '#64748B';
  ctx.font = '12px monospace';
  ['2672.00', '2660.00', '2648.00', '2636.00', '2624.00'].forEach((lbl, i) => {
    ctx.fillText(lbl, 892, 115 + i * 85);
  });

  return canvas.toDataURL('image/png');
}

export function AIChartAnalyser() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [mimeType, setMimeType] = useState<string>('image/png');
  const [instrument, setInstrument] = useState<string>('Auto-Detect');
  const [timeframe, setTimeframe] = useState<string>('H1');
  const [session, setSession] = useState<string>('New York');
  const [notes, setNotes] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<ChartAnalysisResult | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a PNG, JPG, or WEBP chart screenshot.');
      return;
    }
    if (file.size > 9 * 1024 * 1024) {
      setErrorMsg('Image file must be smaller than 9MB.');
      return;
    }
    setErrorMsg('');
    setMimeType(file.type || 'image/png');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setResult(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const loadSampleChart = () => {
    const url = generateSampleChartDataUrl();
    setImagePreview(url);
    setMimeType('image/png');
    setInstrument('XAU/USD (Gold)');
    setTimeframe('H1');
    setSession('New York');
    setNotes('Check liquidity sweep below H1 demand and potential upside target.');
    setErrorMsg('');
    setResult(null);
  };

  const runAnalysis = async () => {
    if (!imagePreview) {
      setErrorMsg('Please upload a chart screenshot or load the sample XAU/USD chart first.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/analyze-chart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imagePreview,
          mimeType,
          instrument,
          timeframe,
          session,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to analyze chart.');
      } else {
        setResult(data.analysis as ChartAnalysisResult);
      }
    } catch {
      setErrorMsg('Network error while contacting AIchart Analyser.');
    } finally {
      setLoading(false);
    }
  };

  const renderBiasBadge = (bias: string) => {
    const lower = bias.toLowerCase();
    if (lower.includes('bull')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0077B6]/10 text-[#0077B6] text-xs font-bold">
          <TrendingUp className="w-4 h-4" />
          <span>{bias}</span>
        </span>
      );
    }
    if (lower.includes('bear')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-bold">
          <TrendingDown className="w-4 h-4" />
          <span>{bias}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-[#0A0A0A] text-xs font-bold">
        <Minus className="w-4 h-4" />
        <span>{bias}</span>
      </span>
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-semibold text-[#0077B6] mb-1">
            AI Chart Analysis · Pure Price Action Only
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
            AI Chart Analyser
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Upload any Forex, Gold (XAU/USD), or NASDAQ (US100) chart screenshot to evaluate Market Structure (BOS/CHoCH), Institutional Zones, Liquidity Sweeps, and Invalidation levels—zero indicator clutter.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={loadSampleChart}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 hover:border-[#0077B6] bg-white text-[#0A0A0A] text-xs font-semibold rounded-lg transition-colors self-start md:self-auto cursor-pointer"
        >
          <CandlestickChart className="w-4 h-4 text-[#0077B6]" />
          <span>Load Sample XAU/USD H1 Chart</span>
        </motion.button>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Upload & Context Controls */}
        <ScrollReveal delay={0.05} className="lg:col-span-5 space-y-5">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
            }}
            className={`border-2 border-dashed rounded-2xl p-6 text-center transition-colors cursor-pointer ${
              dragActive
                ? 'border-[#0077B6] bg-[#0077B6]/5'
                : 'border-slate-300 hover:border-[#0077B6] bg-[#F8FAFC]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />

            {imagePreview ? (
              <div className="space-y-3">
                <img
                  src={imagePreview}
                  alt="Uploaded trading chart preview"
                  referrerPolicy="no-referrer"
                  className="w-full max-h-64 object-contain rounded-xl border border-slate-200 bg-white"
                />
                <p className="text-xs font-medium text-[#0077B6]">
                  Chart loaded · Click or drag to replace screenshot
                </p>
              </div>
            ) : (
              <div className="py-6 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-center mx-auto">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0A0A0A]">
                    Drag &amp; drop your TradingView or MT5 screenshot
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Supports PNG, JPG, or WEBP up to 9MB
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Instrument Hint
              </label>
              <select
                value={instrument}
                onChange={(e) => setInstrument(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#0077B6]"
              >
                {INSTRUMENTS.map((inst) => (
                  <option key={inst} value={inst}>
                    {inst}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                  Timeframe
                </label>
                <div className="grid grid-cols-4 gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                        timeframe === tf
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-slate-600 hover:text-[#0A0A0A]'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                  Session
                </label>
                <select
                  value={session}
                  onChange={(e) => setSession(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#0077B6]"
                >
                  {SESSIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Optional Question or Focus Area
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Is this H1 low a valid liquidity sweep or a true BOS?"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6] resize-none"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={runAnalysis}
              className="w-full py-3 px-5 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Analyzing Pure Price Action...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Analyze Chart with NASGOD AI</span>
                </>
              )}
            </button>
          </div>
        </ScrollReveal>

        {/* Right: Structured Pure Price Action Output */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
          {!result && !loading && (
            <motion.div
              key="analyser-empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
              className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 sm:p-10 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mx-auto text-[#0077B6]">
                <CandlestickChart className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-[#0A0A0A]">
                Ready for Naked-Chart Structure Analysis
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Upload a screenshot or click <strong>Load Sample XAU/USD H1 Chart</strong> to inspect how NASGOD breaks down Trend Structure, Institutional Supply/Demand, Liquidity Sweeps, and Trade Invalidation.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-left max-w-xl mx-auto">
                {[
                  '1. Market Structure',
                  '2. Key Zones & OB',
                  '3. Liquidity Sweeps',
                  '4. Entry & SL Plan',
                ].map((step) => (
                  <div
                    key={step}
                    className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-[#0A0A0A]"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {loading && (
            <motion.div
              key="analyser-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white border border-slate-200 rounded-2xl p-8 space-y-5"
            >
              <div className="h-6 bg-slate-100 rounded w-1/3" />
              <div className="h-24 bg-slate-100 rounded" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="h-32 bg-slate-100 rounded" />
                <div className="h-32 bg-slate-100 rounded" />
              </div>
              <div className="h-36 bg-slate-100 rounded" />
            </motion.div>
          )}

          {result && !loading && (
            <motion.div
              key="analyser-result"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_EXPO }}
              className="space-y-5"
            >
              {/* Top Bias Banner */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-mono font-semibold text-[#0A0A0A]">
                      {result.instrumentDetected}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{result.timeframeDetected}</span>
                    <span aria-hidden="true">·</span>
                    <span>{session} Session</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0A0A0A]">
                    {result.actionableScenario.setupTitle}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1">{result.confidenceNote}</p>
                </div>
                {renderBiasBadge(result.bias)}
              </div>

              {/* 1. Market Structure */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                  <Activity className="w-4 h-4 text-[#0077B6]" />
                  <h3>1. Market Structure ({result.marketStructure.trendState})</h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {result.marketStructure.summary}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {result.marketStructure.structureEvents.map((ev, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="font-mono text-[#0077B6] font-bold">•</span>
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2 & 3 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* 2. Institutional Levels */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                    <Layers className="w-4 h-4 text-[#0077B6]" />
                    <h3>2. Key Institutional Levels</h3>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="font-semibold text-slate-500 mb-1">Resistance / Ceiling Zones</p>
                      <ul className="space-y-1 text-[#0A0A0A]">
                        {result.institutionalLevels.resistanceZones.map((z, i) => (
                          <li key={i} className="font-mono">• {z}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-500 mb-1">Support / Floor Zones</p>
                      <ul className="space-y-1 text-[#0A0A0A]">
                        {result.institutionalLevels.supportZones.map((z, i) => (
                          <li key={i} className="font-mono">• {z}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-500 mb-1">Supply, Demand &amp; Breakers</p>
                      <ul className="space-y-1 text-slate-700">
                        {result.institutionalLevels.supplyDemandAndBreakers.map((z, i) => (
                          <li key={i}>• {z}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 3. Liquidity & Candlesticks */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                    <CandlestickChart className="w-4 h-4 text-[#0077B6]" />
                    <h3>3. Liquidity &amp; Candlestick Action</h3>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="font-semibold text-slate-500 mb-1">Liquidity Sweeps &amp; Stop Hunts</p>
                      <ul className="space-y-1.5 text-slate-700">
                        {result.liquidityAndCandlesticks.liquiditySweeps.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-500 mb-1">Candlestick Confirmation</p>
                      <ul className="space-y-1.5 text-slate-700">
                        {result.liquidityAndCandlesticks.candlestickSignals.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Actionable Technical Scenario */}
              <div className="bg-[#0A0A0A] text-white rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#00A8E8]">
                  <Target className="w-4 h-4" />
                  <h3>4. Actionable Technical Scenario</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <p className="text-[11px] text-slate-400">Entry Zone</p>
                    <p className="text-sm font-semibold text-white mt-1">
                      {result.actionableScenario.entryZone}
                    </p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <p className="text-[11px] text-slate-400">Invalidation (Stop Loss)</p>
                    <p className="text-sm font-semibold text-red-300 mt-1">
                      {result.actionableScenario.invalidationStopLoss}
                    </p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <p className="text-[11px] text-slate-400">Target Liquidity (TP)</p>
                    <p className="text-sm font-semibold text-[#00A8E8] mt-1">
                      {result.actionableScenario.targetLiquidityTakeProfit}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white">Risk Guidance:</strong>{' '}
                  {result.actionableScenario.riskManagementTip}
                </p>

                <div className="pt-3 border-t border-white/10 flex items-start gap-2 text-[11px] text-slate-400">
                  <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{result.actionableScenario.disclaimer}</span>
                </div>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
