import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/jpg', 'image/webp']);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const PURE_PRICE_ACTION_SYSTEM_PROMPT = `You are NASGOD, senior institutional Pure Price Action & Technical Structure Analyst at NASGOD Forex Academy.
Analyze the uploaded trading chart screenshot strictly through Pure Price Action and naked-chart market structure — NEVER rely on lagging retail oscillators (RSI, MACD, Stochastic, Bollinger Bands) even if any appear on the chart. Focus exclusively on:
1. Market Structure: Trend direction, Higher Highs / Higher Lows (HH/HL) or Lower Highs / Lower Lows (LH/LL), Break of Structure (BOS), and Change of Character (CHoCH).
2. Key Institutional Levels: Clean Support & Resistance zones, Supply & Demand zones, and Breaker Blocks / Fair Value Gaps visible on price.
3. Liquidity & Candlestick Action: Liquidity sweeps (equal highs/lows, stop hunts), wick rejections, engulfing closes, and displacement candles.
4. Actionable Technical Scenario: High-probability entry zone, clear invalidation (Stop Loss) level, target liquidity (Take Profit), and disciplined 1% risk-management guidance.

Keep explanations clear, structured, practical, and easy to follow for developing traders. Always include an explicit educational disclaimer that technical analysis is not financial advice.`;

async function startServer() {
  const app = express();
  app.use(
    express.json({
      limit: '15mb',
      verify: (req, _res, buf) => {
        (req as express.Request & { rawBody?: Buffer }).rawBody = buf;
      },
    })
  );

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'nasgod-forex-academy' });
  });

  // 1. Gemini Multimodal Vision Chart Analysis Endpoint
  app.post('/api/analyze-chart', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const { imageBase64, mimeType, instrument, timeframe, session, notes } = req.body ?? {};

      if (typeof imageBase64 !== 'string' || imageBase64.length < 32) {
        return res.status(400).json({ error: 'Please upload a valid chart image screenshot.' });
      }

      const normalizedMime = typeof mimeType === 'string' && ALLOWED_MIME_TYPES.has(mimeType.toLowerCase())
        ? (mimeType.toLowerCase() === 'image/jpg' ? 'image/jpeg' : mimeType.toLowerCase())
        : 'image/png';

      // Strip data URL prefix if present
      const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
      if (!cleanBase64 || cleanBase64.length > 14 * 1024 * 1024) {
        return res.status(400).json({ error: 'Chart image exceeds the 10MB upload limit.' });
      }

      const safeInstrument = typeof instrument === 'string' ? instrument.slice(0, 40) : 'Auto-Detect';
      const safeTimeframe = typeof timeframe === 'string' ? timeframe.slice(0, 16) : 'Auto-Detect';
      const safeSession = typeof session === 'string' ? session.slice(0, 32) : 'Any Session';
      const safeNotes = typeof notes === 'string' ? notes.slice(0, 400) : '';

      const userPrompt = [
        'Analyze this trading chart screenshot using NASGOD Pure Price Action methodology.',
        `Selected Instrument Hint: ${safeInstrument}`,
        `Selected Timeframe: ${safeTimeframe}`,
        `Trading Session Context: ${safeSession}`,
        safeNotes ? `Trader Question / Context: ${safeNotes}` : '',
        'Identify visible price levels directly from the chart image if readable, and organize the analysis cleanly into the required JSON schema.',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: normalizedMime,
                data: cleanBase64,
              },
            },
            { text: userPrompt },
          ],
        },
        config: {
          systemInstruction: PURE_PRICE_ACTION_SYSTEM_PROMPT,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              instrumentDetected: { type: Type.STRING },
              timeframeDetected: { type: Type.STRING },
              bias: {
                type: Type.STRING,
                description: 'Must be Bullish, Bearish, or Neutral / Consolidation.',
              },
              confidenceNote: { type: Type.STRING },
              marketStructure: {
                type: Type.OBJECT,
                properties: {
                  trendState: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  structureEvents: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ['trendState', 'summary', 'structureEvents'],
              },
              institutionalLevels: {
                type: Type.OBJECT,
                properties: {
                  resistanceZones: { type: Type.ARRAY, items: { type: Type.STRING } },
                  supportZones: { type: Type.ARRAY, items: { type: Type.STRING } },
                  supplyDemandAndBreakers: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['resistanceZones', 'supportZones', 'supplyDemandAndBreakers'],
              },
              liquidityAndCandlesticks: {
                type: Type.OBJECT,
                properties: {
                  liquiditySweeps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  candlestickSignals: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['liquiditySweeps', 'candlestickSignals'],
              },
              actionableScenario: {
                type: Type.OBJECT,
                properties: {
                  setupTitle: { type: Type.STRING },
                  entryZone: { type: Type.STRING },
                  invalidationStopLoss: { type: Type.STRING },
                  targetLiquidityTakeProfit: { type: Type.STRING },
                  riskManagementTip: { type: Type.STRING },
                  disclaimer: { type: Type.STRING },
                },
                required: [
                  'setupTitle',
                  'entryZone',
                  'invalidationStopLoss',
                  'targetLiquidityTakeProfit',
                  'riskManagementTip',
                  'disclaimer',
                ],
              },
            },
            required: [
              'instrumentDetected',
              'timeframeDetected',
              'bias',
              'confidenceNote',
              'marketStructure',
              'institutionalLevels',
              'liquidityAndCandlesticks',
              'actionableScenario',
            ],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({ error: 'The AI chart analysis service returned an empty response. Please try another chart image.' });
      }

      const parsed = JSON.parse(rawText);
      return res.json({ analysis: parsed });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Chart analysis failed.';
      console.error('Gemini /api/analyze-chart error:', message);
      return res.status(500).json({
        error: message.includes('API_KEY') || message.includes('403')
          ? 'Unable to authenticate with Gemini API. Verify GEMINI_API_KEY in Settings > Secrets.'
          : `Chart analysis failed: ${message}`,
      });
    }
  });

  // 2. Mentorship Enrollment Gateway Note:
  // Payments are handled directly and securely via Selar (https://selar.com/fx_kelvinmentorship)
  // rendered via an in-app checkout modal window without leaving the academy website.

  // 3. Receipt Email Copy Confirmation Endpoint
  app.post('/api/mentorship/email-receipt', (req, res) => {
    const { receiptId, email } = req.body ?? {};
    if (typeof receiptId !== 'string' || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid receipt ID and email address are required.' });
    }
    return res.json({
      sent: true,
      message: `Official payment slip ${receiptId} queued for ${email}. NASGOD will also reach out directly within 24 hours.`,
    });
  });

  // Vite middleware in development, static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NASGOD Forex Academy server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
