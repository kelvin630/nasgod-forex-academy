import { CourseModule } from '../types/academy';

export const NASGOD_LOGO_URL = '/assets/aistudio/IMG_0383_e0fd1a65.JPG';

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'module-1',
    moduleNumber: 1,
    title: 'What is Forex? (The Real-World Basics)',
    subtitle: 'Understand currencies, pairs, and exchange rates without Wall Street jargon.',
    lessons: [
      {
        id: 'm1-l1',
        moduleNumber: 1,
        moduleTitle: 'What is Forex?',
        lessonNumber: 1,
        title: 'Currencies as Economies: The Airport Exchange Booth',
        summary: 'Learn why currency prices move every second using everyday travel and trade examples.',
        realWorldAnalogy:
          'Imagine flying from London to New York. At the airport booth, you trade British Pounds for US Dollars. If more people want US Dollars because the US economy is booming, Dollars cost more Pounds. Forex trading is simply doing that digitally on a global scale.',
        content: [
          'Forex (Foreign Exchange) is the global marketplace where national currencies are exchanged against one another. Unlike a stock exchange with one physical building, Forex runs 24 hours a day, 5 days a week across major financial hubs: Sydney, Tokyo, London, and New York.',
          'Every time a business imports electronics from Japan, a family sends money home abroad, or a central bank adjusts interest rates, demand for currencies shifts. Those shifts create the price movements we read on our charts.',
          'At NASGOD Forex Academy, we treat price charts as a footprint of real supply and demand between institutions—not a casino.',
        ],
        keyTakeaways: [
          'Forex is the exchange of one currency for another, open 24/5.',
          'Strong economic demand makes a currency appreciate against weaker ones.',
          'The biggest price moves happen during the London and New York sessions.',
        ],
        visualType: 'currency-exchange',
        xpReward: 50,
        estimatedMinutes: 5,
      },
      {
        id: 'm1-l2',
        moduleNumber: 1,
        moduleTitle: 'What is Forex?',
        lessonNumber: 2,
        title: 'Base vs. Quote Currency: Buying an Imported Phone',
        summary: 'Decode pairs like EUR/USD and GBP/USD instantly so you always know what you are buying or selling.',
        realWorldAnalogy:
          'Think of buying a smartphone priced at $1,000. The phone is the item you are buying (Base), and USD is the money you pay with (Quote). In EUR/USD = 1.1000, 1 Euro is the "phone" and 1.10 US Dollars is the price tag.',
        content: [
          'Currencies are always traded in pairs because you cannot measure the value of one currency without comparing it to another. The first currency listed is the Base Currency, and the second is the Quote Currency.',
          'If EUR/USD reads 1.1050, it means 1 Euro costs 1.1050 US Dollars. When you click BUY on EUR/USD, you are buying Euros and simultaneously selling US Dollars, expecting the Euro to become more valuable.',
          'When you click SELL on EUR/USD, you expect the Euro to fall relative to the US Dollar.',
        ],
        keyTakeaways: [
          'First currency = Base (always equals 1 unit). Second currency = Quote (the price tag).',
          'Buying a pair means you expect the Base currency to rise against the Quote.',
          'Selling a pair means you expect the Base currency to drop against the Quote.',
        ],
        visualType: 'base-quote',
        xpReward: 50,
        estimatedMinutes: 6,
      },
      {
        id: 'm1-l3',
        moduleNumber: 1,
        moduleTitle: 'What is Forex?',
        lessonNumber: 3,
        title: 'Bid, Ask & Spread: The Car Dealer Comparison',
        summary: 'See how brokers quote two prices and why trading high-liquidity sessions keeps costs tiny.',
        realWorldAnalogy:
          'Walk into a car dealership and the owner offers to sell you a car for $15,000 (Ask) but will only buy your identical car for $14,700 (Bid). That $300 gap is the dealer’s spread. Brokers do the same thing on a much smaller scale.',
        content: [
          'Every trading platform shows two prices: the Bid (price you sell at) and the Ask (price you buy at). The tiny difference between them is called the Spread.',
          'During peak London and New York hours, millions of orders flood the market, making spreads razor-thin on pairs like EUR/USD and XAU/USD. During quiet late-night hours, spreads widen.',
          'Knowing when spreads widen protects you from getting stopped out unnecessarily at rollover.',
        ],
        keyTakeaways: [
          'Ask = price to Buy. Bid = price to Sell.',
          'Spread = Ask minus Bid (your built-in transaction fee).',
          'Always avoid placing tight stop losses right around market rollover (5 PM EST).',
        ],
        visualType: 'bid-ask-spread',
        xpReward: 50,
        estimatedMinutes: 5,
      },
    ],
    quiz: [
      {
        id: 'q1-1',
        question: 'In the currency pair GBP/USD = 1.2700, which currency is the Base currency?',
        options: ['USD (US Dollar)', 'GBP (British Pound)', 'Both are base currencies', 'Neither'],
        correctIndex: 1,
        explanation: 'The first currency listed in any pair (GBP) is always the Base currency representing 1 unit.',
      },
      {
        id: 'q1-2',
        question: 'If you press BUY on EUR/USD, what are you expecting to happen?',
        options: [
          'The Euro will strengthen against the US Dollar',
          'The US Dollar will strengthen against the Euro',
          'The broker spread will drop to zero',
          'Both currencies will freeze',
        ],
        correctIndex: 0,
        explanation: 'Buying a pair means buying the Base currency (EUR) and selling the Quote currency (USD).',
      },
      {
        id: 'q1-3',
        question: 'What is the "Spread" in Forex trading?',
        options: [
          'The profit you make on Fridays',
          'The difference between the Ask (buy) and Bid (sell) price',
          'The maximum leverage on your account',
          'A type of candlestick pattern',
        ],
        correctIndex: 1,
        explanation: 'Just like an exchange booth or car dealer, the spread is the gap between the buying price and selling price.',
      },
      {
        id: 'q1-4',
        question: 'When are Forex spreads typically tightest and price action cleanest?',
        options: [
          'Sunday evening at market open',
          'During the London and New York trading sessions',
          'On major bank holidays',
          'At 5:00 PM New York rollover',
        ],
        correctIndex: 1,
        explanation: 'London and New York sessions bring institutional volume, producing tight spreads and decisive moves.',
      },
    ],
  },
  {
    id: 'module-2',
    moduleNumber: 2,
    title: 'Pips, Lots & Leverage Explained Simply',
    subtitle: 'Master position sizing so you never blow an account by guessing your lot size.',
    lessons: [
      {
        id: 'm2-l1',
        moduleNumber: 2,
        moduleTitle: 'Pips, Lots & Leverage',
        lessonNumber: 1,
        title: 'What is a Pip? Counting Cents & Pesewas on a Price Tag',
        summary: 'Measure exact market movement across Forex pairs, JPY pairs, Gold (XAU/USD), and US100.',
        realWorldAnalogy:
          'If a gallon of milk moves from $3.25 to $3.26, it moved by 1 cent. In Forex, EUR/USD moving from 1.1050 to 1.1051 is 1 Pip—the fourth decimal place that acts as the universal ruler of price movement.',
        content: [
          'A Pip ("Percentage in Point") is how traders measure price distance. For almost all Forex pairs like EUR/USD or GBP/USD, 1 pip is the 4th decimal digit (0.0001).',
          'Japanese Yen pairs (like USD/JPY or GBP/JPY) are the famous exception: because the Yen trades around 150 per Dollar, 1 pip is the 2nd decimal digit (0.01).',
          'On Gold (XAU/USD), a move from 2650.00 to 2650.10 is 1 pip ($0.10). On NASDAQ (US100), traders measure movement in Index Points (e.g., 20,500 to 20,550 = 50 points).',
        ],
        keyTakeaways: [
          'Standard pairs (EUR/USD): 4th decimal place = 1 Pip.',
          'JPY pairs (USD/JPY): 2nd decimal place = 1 Pip.',
          'Gold (XAU/USD): $0.10 = 1 Pip ($1.00 = 10 Pips).',
        ],
        visualType: 'pip-ruler',
        xpReward: 60,
        estimatedMinutes: 6,
      },
      {
        id: 'm2-l2',
        moduleNumber: 2,
        moduleTitle: 'Pips, Lots & Leverage',
        lessonNumber: 2,
        title: 'Micro, Mini & Standard Lots: Bottles, Cartons, and Pallets',
        summary: 'Turn pip movements into exact dollar gains or losses using the three standard lot tiers.',
        realWorldAnalogy:
          'Think of buying water at a wholesale market. A Micro Lot (0.01) is 1 small bottle (~$0.10 per pip). A Mini Lot (0.10) is a carton (~$1.00 per pip). A Standard Lot (1.00) is an entire pallet (~$10.00 per pip).',
        content: [
          'Pips measure distance, while Lot Size determines how much each pip is worth in real money. Choosing the wrong lot size is the #1 reason beginners lose accounts quickly.',
          'On USD-quoted pairs like EUR/USD: 0.01 lot ≈ $0.10/pip, 0.10 lot ≈ $1.00/pip, and 1.00 lot ≈ $10.00/pip.',
          'A disciplined trader never picks a random lot size. Instead, you use our NASGOD Lot Size Calculator with your Stop Loss distance so every trade risks the exact same dollar percentage.',
        ],
        keyTakeaways: [
          '0.01 Micro Lot ≈ $0.10 per pip on EUR/USD.',
          '0.10 Mini Lot ≈ $1.00 per pip on EUR/USD.',
          '1.00 Standard Lot ≈ $10.00 per pip on EUR/USD.',
        ],
        visualType: 'lot-sizes',
        xpReward: 60,
        estimatedMinutes: 6,
      },
      {
        id: 'm2-l3',
        moduleNumber: 2,
        moduleTitle: 'Pips, Lots & Leverage',
        lessonNumber: 3,
        title: 'How Leverage Works: The Real Estate Down-Payment Analogy',
        summary: 'Understand why leverage is a sharp tool that amplifies both discipline and mistakes.',
        realWorldAnalogy:
          'Suppose you buy a $100,000 apartment using a $10,000 down payment (10:1 leverage). If the apartment value rises by $10,000 (+10%), your $10,000 cash doubled (+100%)! But if it drops by $10,000, your entire deposit is wiped out.',
        content: [
          'Leverage allows you to control a larger currency position with a smaller deposit called Margin. For example, 1:100 leverage lets $1,000 control $100,000 of buying power.',
          'High leverage does NOT force you to take huge risks—over-sizing your lot does. Even with 1:100 leverage, if you use a proper Stop Loss and risk only 1% of your balance, your downside stays strictly capped.',
          'Treat leverage as breathing room for margin, never as an excuse to open massive lot sizes.',
        ],
        keyTakeaways: [
          'Leverage lets a smaller deposit (Margin) control a larger trade size.',
          'Leverage amplifies losses just as fast as gains if lot sizes are too large.',
          'Keep actual risk per trade at 0.5%–1% regardless of account leverage.',
        ],
        visualType: 'leverage-margin',
        xpReward: 60,
        estimatedMinutes: 5,
      },
    ],
    quiz: [
      {
        id: 'q2-1',
        question: 'If EUR/USD moves from 1.0820 to 1.0845, how many pips did it move?',
        options: ['2.5 pips', '25 pips', '250 pips', '0.25 pips'],
        correctIndex: 1,
        explanation: '1.0845 minus 1.0820 equals 0.0025, which is 25 pips at the 4th decimal place.',
      },
      {
        id: 'q2-2',
        question: 'Roughly how much is 1 pip worth when trading a 0.10 Mini Lot on EUR/USD?',
        options: ['$0.10 per pip', '$1.00 per pip', '$10.00 per pip', '$100.00 per pip'],
        correctIndex: 1,
        explanation: 'A 0.10 Mini Lot equals 10,000 units, making each 0.0001 pip worth $1.00.',
      },
      {
        id: 'q2-3',
        question: 'On USD/JPY, which decimal place represents 1 full pip?',
        options: ['The 1st decimal place', 'The 2nd decimal place (0.01)', 'The 4th decimal place (0.0001)', 'The 5th decimal place'],
        correctIndex: 1,
        explanation: 'Yen pairs quote around 2 decimal places, so 0.01 is 1 pip.',
      },
      {
        id: 'q2-4',
        question: 'What is the smartest way to protect yourself when using high leverage?',
        options: [
          'Never use a Stop Loss',
          'Calculate lot size around a strict 1% risk limit per trade',
          'Only trade on weekends',
          'Double your lot size after a loss',
        ],
        correctIndex: 1,
        explanation: 'Controlling lot size via a fixed 1% risk budget neutralizes the danger of high leverage.',
      },
    ],
  },
  {
    id: 'module-3',
    moduleNumber: 3,
    title: 'Pure Price Action & Market Structure',
    subtitle: 'Read raw Japanese candlesticks, zones, and market direction without messy indicators.',
    lessons: [
      {
        id: 'm3-l1',
        moduleNumber: 3,
        moduleTitle: 'Pure Price Action',
        lessonNumber: 1,
        title: 'Japanese Candlesticks: The Tug-of-War Between Buyers and Sellers',
        summary: 'Read candle bodies and rejection wicks to spot where institutional buyers or sellers stepped in.',
        realWorldAnalogy:
          'Picture a tug-of-war match. The thick Candle Body shows who won the round from start to finish. A long Wick sticking out one side is like a team getting dragged far over the line before violently snapping back.',
        content: [
          'Indicators lag behind price because they are calculated from past candles. Pure Price Action reads the candle itself in real time.',
          'Each candle shows four prices: Open, High, Low, and Close. A thick body with tiny wicks means strong momentum (displacement). A long bottom wick shows sellers tried to push price down, got absorbed by buyers, and snapped back up.',
          'Before entering any trade, ask: "Who closed stronger—buyers or sellers—and where did rejection happen?"',
        ],
        keyTakeaways: [
          'Candle body = net control between Open and Close.',
          'Long rejection wick = liquidity sweep and aggressive counter-orders.',
          'Always wait for candle close before trusting a signal.',
        ],
        visualType: 'candlestick',
        xpReward: 70,
        estimatedMinutes: 7,
      },
      {
        id: 'm3-l2',
        moduleNumber: 3,
        moduleTitle: 'Pure Price Action',
        lessonNumber: 2,
        title: 'Support & Resistance: Floors and Ceilings in a Room',
        summary: 'Mark clean horizontal zones where price repeatedly bounces—and see what happens when a floor breaks.',
        realWorldAnalogy:
          'Bounce a basketball inside a two-story house. It hits the floor (Support) and bounces up to the ceiling (Resistance). If you throw it hard enough to smash through the ceiling, that old ceiling becomes the new floor of the upstairs room!',
        content: [
          'Support and Resistance are ZONES, not razor-thin lines. Institutional orders cluster around previous swing highs, swing lows, and round psychological numbers (like 2600 on Gold or 1.1000 on EUR/USD).',
          'When Resistance is decisively broken with a strong candle close, traders watch for price to retest that broken ceiling as new Support (Role Reversal / Breaker).',
          'Keep your chart clean: mark 2–3 major H4/D1 zones rather than drawing 20 lines everywhere.',
        ],
        keyTakeaways: [
          'Support = floor where buyers defend price. Resistance = ceiling where sellers defend.',
          'Draw zones cleanly across candle wicks/bodies, not messy spiderwebs.',
          'Broken Resistance often turns into fresh Support on a retest.',
        ],
        visualType: 'support-resistance',
        xpReward: 70,
        estimatedMinutes: 7,
      },
      {
        id: 'm3-l3',
        moduleNumber: 3,
        moduleTitle: 'Pure Price Action',
        lessonNumber: 3,
        title: 'Market Structure: Staircases, BOS & CHoCH',
        summary: 'Identify bullish uptrends, bearish downtrends, and exact reversal shifts using pure structure.',
        realWorldAnalogy:
          'Walking up a staircase means every step is higher than the last (Higher Highs and Higher Lows). If you suddenly trip and fall below the previous step, the staircase pattern broke—warning you the direction just changed.',
        content: [
          'In an Uptrend, price prints Higher Highs (HH) and Higher Lows (HL). Every time price breaks above the previous high, that is a Break of Structure (BOS) confirming trend continuation.',
          'In a Downtrend, price prints Lower Lows (LL) and Lower Highs (LH).',
          'When an uptrend breaks below its most recent Higher Low, that first structural crack is a Change of Character (CHoCH)—your early clue to stop looking for buys and prepare for a shift.',
        ],
        keyTakeaways: [
          'Uptrend = Higher Highs + Higher Lows. Downtrend = Lower Lows + Lower Highs.',
          'BOS (Break of Structure) confirms the current trend is continuing.',
          'CHoCH (Change of Character) signals a potential trend reversal.',
        ],
        visualType: 'market-structure',
        xpReward: 75,
        estimatedMinutes: 8,
      },
    ],
    quiz: [
      {
        id: 'q3-1',
        question: 'What does a long lower wick on a candle at a Support zone usually tell you?',
        options: [
          'Sellers forced price down, then strong buyers stepped in and pushed it back up',
          'The market is closed',
          'Volume is zero',
          'Indicators are broken',
        ],
        correctIndex: 0,
        explanation: 'A long lower rejection wick shows downward liquidity was swept and buyers aggressively defended the zone.',
      },
      {
        id: 'q3-2',
        question: 'In the floor-and-ceiling analogy, what happens when price breaks cleanly above Resistance and pulls back?',
        options: [
          'The broken ceiling often acts as new Support',
          'The chart resets to zero',
          'Support disappears forever',
          'Spreads become 100 pips',
        ],
        correctIndex: 0,
        explanation: 'Broken resistance frequently flips into support (role reversal) on a clean retest.',
      },
      {
        id: 'q3-3',
        question: 'What defines a healthy Bullish Market Structure?',
        options: [
          'Lower Highs and Lower Lows',
          'Higher Highs (HH) and Higher Lows (HL)',
          'Sideways choppy candles',
          'Crossing moving averages only',
        ],
        correctIndex: 1,
        explanation: 'An uptrend climbs like a staircase, printing successive Higher Highs and Higher Lows.',
      },
      {
        id: 'q3-4',
        question: 'What is a Change of Character (CHoCH)?',
        options: [
          'Changing your broker password',
          'The first structural break against the prevailing trend (e.g., breaking a Higher Low in an uptrend)',
          'Adding 5 indicators to TradingView',
          'Increasing lot size mid-trade',
        ],
        correctIndex: 1,
        explanation: 'CHoCH marks the first sign that the prior trend structure has failed and momentum may reverse.',
      },
    ],
  },
  {
    id: 'module-4',
    moduleNumber: 4,
    title: 'Risk Management & Trading Psychology',
    subtitle: 'Protect your capital like a fund manager and pass prop firm evaluations consistently.',
    lessons: [
      {
        id: 'm4-l1',
        moduleNumber: 4,
        moduleTitle: 'Risk Management & Psychology',
        lessonNumber: 1,
        title: 'The 1% Risk Rule: Never Betting the Whole Farm',
        summary: 'Discover why risking 1% per setup makes losing streaks survivable and keeps emotions calm.',
        realWorldAnalogy:
          'A smart farmer never spends 100% of their seed budget on a single risky week of weather. If frost hits, they are out of business. By planting only 1% per batch, even five bad storms leave 95% of capital intact.',
        content: [
          'Even the best institutional traders lose trades. What separates funded traders from blown accounts is math.',
          'If you risk 20% per trade, just 5 losses in a row wipes you out. If you risk 1% per trade, 5 losses in a row only puts you down 5%—completely calm, recoverable, and inside prop firm limits.',
          'Your Stop Loss is not an optional suggestion; it is your business insurance policy.',
        ],
        keyTakeaways: [
          'Risk a maximum of 0.5% to 1% of account equity per trade.',
          'Never move your Stop Loss further away once a trade is live.',
          'Preserving capital is job #1; profits are job #2.',
        ],
        visualType: 'risk-survival',
        xpReward: 70,
        estimatedMinutes: 6,
      },
      {
        id: 'm4-l2',
        moduleNumber: 4,
        moduleTitle: 'Risk Management & Psychology',
        lessonNumber: 2,
        title: 'Risk-to-Reward Ratios (1:2 and 1:3): Winning Even at 40% Accuracy',
        summary: 'Do the math on why asymmetric payoffs let you stay profitable even when more trades lose than win.',
        realWorldAnalogy:
          'Imagine a game where every time you lose, you pay $10, and every time you win, you collect $30 (1:3 Risk-to-Reward). Out of 10 rounds, if you lose 6 (-$60) and win only 4 (+$120), you still walk away +$60 richer!',
        content: [
          'Beginners obsess over having a 90% win rate. Professionals obsess over Risk-to-Reward (R:R).',
          'At a 1:3 R:R (risking 1% to target 3%), you only need to win 26% of your trades to break even. Winning 40%–50% produces explosive, sustainable equity growth.',
          'Always identify your target liquidity zone BEFORE entering so you confirm at least a 1:2 R:R exists.',
        ],
        keyTakeaways: [
          'Target minimum 1:2 or 1:3 Risk-to-Reward setups.',
          'At 1:3 R:R, a 40% win rate is strongly profitable.',
          'Skip trades where nearby opposing zones limit your reward.',
        ],
        visualType: 'risk-reward',
        xpReward: 70,
        estimatedMinutes: 6,
      },
      {
        id: 'm4-l3',
        moduleNumber: 4,
        moduleTitle: 'Risk Management & Psychology',
        lessonNumber: 3,
        title: 'The NASGOD Pre-Session Routine: Discipline Over Impulse',
        summary: 'Follow a repeatable 4-step checklist before London or New York open to eliminate FOMO.',
        realWorldAnalogy:
          'Commercial pilots fly thousands of times, yet they still read the exact same pre-flight checklist every single morning. Checklists remove guesswork when pressure rises.',
        content: [
          'Step 1 — Check High-Impact News: Visit an economic calendar for USD/GBP/EUR red-folder events (CPI, NFP, FOMC) so you are never blindsided.',
          'Step 2 — Top-Down Structure: Mark D1/H4 trend bias and key liquidity zones first, then drop to H1/M15 for entries.',
          'Step 3 — Calculate Exact Lot Size: Enter Stop Loss pips and 1% risk in the NASGOD Lot Size Calculator.',
          'Step 4 — Set & Respect Alerts: Wait for price to come to your zone. If no A+ setup appears, closing your laptop with 0 trades is a winning day.',
        ],
        keyTakeaways: [
          'Top-down analysis: D1/H4 bias → H1 levels → M15 execution.',
          'Always check red-folder news before London/NY open.',
          'No setup = No trade. Capital preservation beats boredom trades.',
        ],
        visualType: 'pre-session-routine',
        xpReward: 80,
        estimatedMinutes: 7,
      },
      {
        id: 'm4-l4',
        moduleNumber: 4,
        moduleTitle: 'Risk Management & Psychology',
        lessonNumber: 4,
        title: 'Stop Loss (SL) & Take Profit (TP): Your Safety Shield and Profit Target',
        summary: 'Learn what Stop Loss and Take Profit orders do, where to place them on Buy vs. Sell trades, and why you never enter without both.',
        realWorldAnalogy:
          'Think of Stop Loss (SL) as your car’s seatbelt and airbag—it automatically stops your loss if price crashes the wrong way so your account survives. Take Profit (TP) is your automatic cashier—when price hits your goal while you are away or asleep, MT5 closes the trade and locks in your profit automatically.',
        content: [
          'Before you ever click Buy or Sell on a trading platform, you must understand the two automated protection orders every trade needs: Stop Loss (SL) and Take Profit (TP).',
          'A Stop Loss (SL) is a preset price level where your broker automatically closes a losing trade to cap your maximum loss at your 1% risk budget. Even if your phone battery dies or internet disconnects, your Stop Loss protects your balance.',
          'A Take Profit (TP) is a preset price level where your broker automatically closes a winning trade once price reaches your target zone—preventing greed from turning a winning trade into a loss.',
          'Direction Rule (Buy vs. Sell): On a BUY trade (expecting price to rise), Stop Loss sits BELOW your entry price and Take Profit sits ABOVE your entry price. On a SELL trade (expecting price to drop), Stop Loss sits ABOVE your entry price and Take Profit sits BELOW your entry price.',
        ],
        keyTakeaways: [
          'Stop Loss (SL) protects your account automatically at your 1% risk limit.',
          'Take Profit (TP) automatically banks your winnings at your target zone.',
          'BUY trade: TP is ABOVE entry, SL is BELOW entry. SELL trade: SL is ABOVE entry, TP is BELOW entry.',
        ],
        visualType: 'stop-loss-take-profit',
        xpReward: 80,
        estimatedMinutes: 7,
      },
    ],
    quiz: [
      {
        id: 'q4-1',
        question: 'If you have a $10,000 account and follow the 1% Risk Rule, what is your maximum dollar risk per trade?',
        options: ['$1,000', '$500', '$100', '$10'],
        correctIndex: 2,
        explanation: '1% of $10,000 is $100, keeping drawdowns small and controllable.',
      },
      {
        id: 'q4-2',
        question: 'If you take 10 trades at 1:3 Risk-to-Reward ($100 risk / $300 reward) and win 4 while losing 6, what is your net profit?',
        options: ['-$200 loss', '$0 breakeven', '+$600 profit', '+$1,200 profit'],
        correctIndex: 2,
        explanation: '4 wins × $300 = $1,200 minus 6 losses × $100 ($600) = +$600 net profit.',
      },
      {
        id: 'q4-3',
        question: 'What is the proper sequence for NASGOD Top-Down Price Action analysis?',
        options: [
          'M1 → M5 → D1',
          'D1/H4 Market Structure & Zones → H1/M15 Entry Refinement',
          'Look only at 1-minute candles',
          'Open a trade first, check news later',
        ],
        correctIndex: 1,
        explanation: 'Higher timeframes (D1/H4) dictate major liquidity and bias; lower timeframes refine precise entries.',
      },
      {
        id: 'q4-4',
        question: 'What should you do if price has NOT reached your planned key zone during your trading session?',
        options: [
          'Force a trade in the middle of nowhere out of boredom',
          'Wait patiently or walk away with zero trades',
          'Remove your Stop Loss',
          'Triple your lot size',
        ],
        correctIndex: 1,
        explanation: 'Patience is an edge. Staying flat when no A+ setup forms protects your capital for clean setups.',
      },
      {
        id: 'q4-5',
        question: 'If you are opening a BUY trade on EUR/USD at 1.1050, where must your Stop Loss (SL) and Take Profit (TP) be placed?',
        options: [
          'SL above 1.1050 and TP below 1.1050',
          'SL below 1.1050 (e.g. 1.1020) and TP above 1.1050 (e.g. 1.1140)',
          'Both SL and TP at the exact same price',
          'Leave both SL and TP empty',
        ],
        correctIndex: 1,
        explanation: 'On a Buy trade, you profit when price rises above your entry (TP above) and limit loss if price drops (SL below).',
      },
    ],
  },
  {
    id: 'module-5',
    moduleNumber: 5,
    title: 'Trading Platforms: MT5, XM Broker, TradingView & First Trade',
    subtitle: 'Download MetaTrader 5, connect XM Broker, chart on TradingView, and place your first trade safely.',
    lessons: [
      {
        id: 'm5-plat-1',
        moduleNumber: 5,
        moduleTitle: 'Trading Platforms',
        lessonNumber: 1,
        title: 'How to Download & Install MetaTrader 5 (MT5)',
        summary: 'Install the official MetaQuotes MetaTrader 5 terminal safely on Android, iOS, Windows, or macOS.',
        realWorldAnalogy:
          'Think of MetaTrader 5 as the cash register or steering wheel where you actually press Buy and Sell. Even if you inspect road maps elsewhere, MT5 is the clean order terminal connected to your broker.',
        content: [
          'MetaTrader 5 (MT5) is free trading terminal software developed directly by MetaQuotes Software Corp. Always download MT5 directly from MetaQuotes or the official Apple App Store / Google Play Store—never from third-party APK websites.',
          'Step 1 — Pick Your Device: Choose Mobile (Android via Google Play or iPhone/iPad via App Store) or Desktop (Windows .exe or macOS native .pkg installer) using the official links in the visual guide below.',
          'Step 2 — Verify the Publisher: Confirm the developer name reads "MetaQuotes Software Corp." or "MetaQuotes Ltd." before tapping Install.',
          'Step 3 — Skip the Default Generic Demo: The first time MT5 opens, it may auto-create a generic "MetaQuotes-Demo" account. In the next lesson, we will search for your XM Broker server so your real or demo XM account connects properly.',
        ],
        keyTakeaways: [
          'Only download MT5 from official MetaQuotes links, Google Play, or Apple App Store.',
          'MT5 is your execution terminal for placing orders, Stop Losses, and Take Profits.',
          'Ignore the auto-created MetaQuotes-Demo once you link your XM Broker server.',
        ],
        visualType: 'mt5-download',
        xpReward: 70,
        estimatedMinutes: 6,
      },
      {
        id: 'm5-plat-2',
        moduleNumber: 5,
        moduleTitle: 'Trading Platforms',
        lessonNumber: 2,
        title: 'How to Open XM Broker & Connect It to MT5',
        summary: 'Set up your XM account, locate your exact XMGlobal-MT5 server and Login ID, and sign in inside MetaTrader 5.',
        realWorldAnalogy:
          'MetaTrader 5 is like a smartphone SIM-free handset, and XM is your mobile carrier. Until you insert your carrier details (XM Server, Login ID, and Trading Password), the terminal cannot place live market calls.',
        content: [
          'Step 1 — Create Your XM Account (Select MT5): Register your XM profile (Demo or Real) via the NASGOD XM Partner Link below and enter Partner Code RAFII27KY during registration. When configuring your trading account, set Platform to MT5 (not MT4), pick Standard or Ultra Low, and choose USD base currency.',
          'Step 2 — Note Your 3 Exact Credentials: Open your XM Members Area (or welcome email) and copy three exact details: (1) Numeric MT5 Login ID, (2) Exact Broker Server (for example XMGlobal-MT5 or XMGlobal-MT5 3), and (3) Your MT5 Trading Password.',
          'Step 3 — Search "XM Global" Inside MT5: Open MT5 → tap Settings / Manage Accounts (+) on mobile, or File → Login to Trade Account on desktop. Type "XMGlobal" in the broker search bar and select XM Global Limited.',
          'Step 4 — Sign In & Confirm Live Quotes: Select the exact server number shown in your XM dashboard, enter your numeric Login ID and Trading Password (NOT your XM website login email/password), and tap Login. Verify live prices tick in Quotes and your balance appears in the Trade tab.',
        ],
        keyTakeaways: [
          'Register with NASGOD XM Partner Code RAFII27KY and choose MT5 (not MT4) for your trading account.',
          'XMGlobal-MT5 and XMGlobal-MT5 3 are separate servers—match the exact number from your XM portal.',
          'Use your MT5 Trading Password and numeric Login ID inside MT5, not your email login.',
        ],
        visualType: 'xm-connect',
        xpReward: 80,
        estimatedMinutes: 8,
      },
      {
        id: 'm5-plat-3',
        moduleNumber: 5,
        moduleTitle: 'Trading Platforms',
        lessonNumber: 3,
        title: 'How to Use TradingView for Clean Pure Price Action',
        summary: 'Set up TradingView Supercharts, a focused XAU/USD & US100 watchlist, top-down timeframes, and R:R zones.',
        realWorldAnalogy:
          'Professionals analyze charts on TradingView like an architect studying clean blueprints on a wide desk, then walk over to MT5 solely to build the order with exact lot sizing.',
        content: [
          'Step 1 — Launch TradingView Supercharts: Open TradingView via the official NASGOD referral link below and select Products → Supercharts. The free plan gives you everything needed for Pure Price Action because NASGOD uses zero lagging indicators.',
          'Step 2 — Build a Focused Watchlist: Click the Watchlist (+) icon on the top-right and add XAUUSD (Gold), US100 / NDX (NASDAQ), EURUSD, GBPUSD, USDJPY, and GBPJPY. Remove noisy default stocks or crypto clutter.',
          'Step 3 — Keep Candlesticks 100% Naked & Star Timeframes: Remove default volume bars or indicators. Star D1, H4, H1, and M15 in the top-left timeframe bar so you can run top-down analysis in one click.',
          'Step 4 — Master the 4 Essential Drawing Tools & Alerts: Use Horizontal Line (Alt + H) for Key Support/Resistance, Rectangle for Supply/Demand & Order Blocks, Trendline (Alt + T) for BOS/CHoCH, and the Long/Short Position tool to verify 1:3 R:R. Press Alt + A for Price Alerts, and snap a chart screenshot via the Camera icon to test inside AIchart Analyser.',
        ],
        keyTakeaways: [
          'Analyze on TradingView cleanly; calculate lots on NASGOD Calculator; execute on MT5.',
          'Star D1 → H4 → H1 → M15 and delete indicator clutter for crystal-clear candle reads.',
          'Use Long/Short Position boxes and Alt + A alerts to stay patient for A+ setups.',
        ],
        visualType: 'tradingview-setup',
        xpReward: 80,
        estimatedMinutes: 8,
      },
      {
        id: 'm5-plat-4',
        moduleNumber: 5,
        moduleTitle: 'Trading Platforms',
        lessonNumber: 4,
        title: 'How to Place Your First Trade Step-by-Step (With SL & TP)',
        summary: 'Execute your first Demo trade on MT5 calmly using your TradingView levels, 1% lot size, Stop Loss, and Take Profit.',
        realWorldAnalogy:
          'Placing a trade is like booking a custom flight: first you inspect the route map (TradingView), weigh your luggage safely (Lot Size Calculator), set your emergency exit and landing airport (Stop Loss & Take Profit), and only THEN press Book (Buy or Sell on MT5).',
        content: [
          'Important Before You Start: Always practice your first 15–20 trades on your XM Demo account inside MetaTrader 5 first—and make sure you completed Module 4 Lesson 4 on Stop Loss (SL) and Take Profit (TP)!',
          'Step 1 — Read Entry, SL & TP from TradingView: Mark your Support/Resistance or BOS setup on TradingView. Drop the Long Position (Buy) or Short Position (Sell) tool to note two exact prices: your Stop Loss (SL) price and your Take Profit (TP) price, plus your Stop Loss distance in pips.',
          'Step 2 — Size Your Lot in the NASGOD Calculator: Open the Lot Size Calculator tab, type your account balance, 1% risk, and Stop Loss pips. For beginners practicing on a starter or Demo account, start with a safe 0.01 Micro Lot.',
          'Step 3 — Fill Out the MT5 "New Order" Ticket: In MetaTrader 5, go to Quotes → tap your currency pair (e.g. EUR/USD or XAU/USD) → tap Trade / New Order. Set Order Type to Market Execution, adjust Lot Size to your calculated lot (e.g. 0.01), type your Stop Loss price into the SL box, and type your Take Profit price into the TP box.',
          'Step 4 — Double-Check SL/TP Direction & Execute: Verify Buy (TP above Entry, SL below Entry) or Sell (SL above Entry, TP below Entry), then press Buy by Market or Sell by Market. Your live trade appears in the Trade tab where Stop Loss and Take Profit protect you automatically.',
        ],
        keyTakeaways: [
          'Always test your first trades on a Demo account before trading live money.',
          'Never tap Buy or Sell without typing both your Stop Loss (SL) and Take Profit (TP).',
          'Workflow: Chart on TradingView → Size lot on Calculator → Enter SL, TP & Execute on MT5.',
        ],
        visualType: 'first-trade',
        xpReward: 90,
        estimatedMinutes: 9,
      },
    ],
    quiz: [
      {
        id: 'q5p-1',
        question: 'Where should you always download MetaTrader 5 (MT5) from?',
        options: [
          'Random third-party file sharing sites',
          'Official MetaQuotes Software Corp. links on Google Play, Apple App Store, or MetaQuotes desktop downloads',
          'Social media direct messages',
          'Inside TradingView indicators tab',
        ],
        correctIndex: 1,
        explanation: 'Always install MT5 directly from official MetaQuotes sources to guarantee security and broker server compatibility.',
      },
      {
        id: 'q5p-2',
        question: 'Why does MT5 reject a login even when a student enters their XM website email and password?',
        options: [
          'MT5 is closed on weekdays',
          'MT5 requires your numeric MT5 Login ID, exact XMGlobal-MT5 server name, and MT5 Trading Password',
          'XM only supports stocks',
          'You must delete TradingView first',
        ],
        correctIndex: 1,
        explanation: 'MT5 connects using your numeric account Login ID, exact server number (e.g. XMGlobal-MT5 3), and dedicated Trading Password.',
      },
      {
        id: 'q5p-3',
        question: 'In the NASGOD Pure Price Action workflow, what is TradingView primarily used for?',
        options: [
          'Stacking 6 moving averages and RSI oscillators',
          'Clean top-down chart analysis (D1 → H4 → H1 → M15), marking key levels, and measuring R:R before executing on MT5',
          'Generating broker passwords',
          'Skipping Stop Losses',
        ],
        correctIndex: 1,
        explanation: 'TradingView gives crisp multi-timeframe charting and drawing tools without clutter, while MT5 handles order execution.',
      },
      {
        id: 'q5p-4',
        question: 'Which TradingView keyboard shortcut quickly places a horizontal Support/Resistance line or Price Alert?',
        options: [
          'Alt + H for Horizontal Line, Alt + A for Price Alert',
          'Ctrl + W to close the tab',
          'F12 to reset account balance',
          'Spacebar to execute a live market order on XM',
        ],
        correctIndex: 0,
        explanation: 'Alt + H drops a horizontal level line and Alt + A creates a price alert directly at your key zone.',
      },
      {
        id: 'q5p-5',
        question: 'Before pressing Buy or Sell inside the MT5 New Order screen, which three fields must be filled in properly?',
        options: [
          'Lot Size, Stop Loss (SL), and Take Profit (TP)',
          'Your home address, birth year, and indicator colors',
          'Only Lot Size—Stop Loss is optional',
          'TradingView username and password',
        ],
        correctIndex: 0,
        explanation: 'Every trade ticket must have a risk-calculated Lot Size plus both Stop Loss (SL) and Take Profit (TP) set before execution.',
      },
    ],
  },
];

export const TOTAL_LESSONS_COUNT = COURSE_MODULES.reduce(
  (acc, m) => acc + m.lessons.length,
  0
);

export const QUIZ_PASS_THRESHOLD = 75;

/**
 * Returns the first earlier Beginner module whose compulsory quiz has not yet
 * been passed (>= 75%), or null if all prerequisite module quizzes are passed.
 */
export function getBlockingQuizModule(
  targetModuleNumber: number,
  quizScores: Record<string, number>
): CourseModule | null {
  if (targetModuleNumber <= 1) return null;
  for (const mod of COURSE_MODULES) {
    if (mod.moduleNumber >= targetModuleNumber) break;
    const score = quizScores[mod.id] ?? 0;
    if (score < QUIZ_PASS_THRESHOLD) {
      return mod;
    }
  }
  return null;
}

export function isAllBeginnerQuizzesPassed(
  quizScores: Record<string, number>
): boolean {
  return COURSE_MODULES.every(
    (mod) => (quizScores[mod.id] ?? 0) >= QUIZ_PASS_THRESHOLD
  );
}

export const ADVANCE_MODULE: CourseModule = {
  id: 'module-6-advance',
  moduleNumber: 6,
  title: 'Advance Market Analysis & Institutional Execution',
  subtitle: 'Unlocked with the $300 Advance Mentorship & Analysis Program.',
  isAdvance: true,
  lessons: [
    {
      id: 'm5-l1',
      moduleNumber: 6,
      moduleTitle: 'Advance Market Analysis',
      lessonNumber: 1,
      title: 'Institutional Order Blocks, Breaker Blocks & Fair Value Gaps',
      summary:
        'Identify high-probability institutional footprints where banks and liquidity providers re-accumulate orders.',
      realWorldAnalogy:
        'Think of a warehouse loading dock. When huge trucks load cargo so fast they leave open boxes behind (Fair Value Gap), they always send a smaller van back to the loading dock (Order Block) before driving the full route.',
      content: [
        'Retail traders chase green and red candles after a move has already happened. Institutional price action traders mark the last opposing candle before explosive displacement—known as an Order Block (OB).',
        'When an Order Block is paired with a 3-candle imbalance (Fair Value Gap / FVG) and a clean Break of Structure (BOS), price frequently retraces back into that zone to mitigate unfilled institutional orders before continuing.',
        'If an Order Block fails and price closes strongly through it, it flips polarity into a Breaker Block—a high-conviction continuation zone on the retest.',
      ],
      keyTakeaways: [
        'Valid Order Blocks must precede an impulsive Break of Structure with displacement.',
        'Fair Value Gaps act as magnets drawing price back into premium/discount equilibrium.',
        'Wait for lower-timeframe CHoCH inside an H4 Order Block before executing.',
      ],
      visualType: 'support-resistance',
      xpReward: 120,
      estimatedMinutes: 12,
    },
    {
      id: 'm5-l2',
      moduleNumber: 6,
      moduleTitle: 'Advance Market Analysis',
      lessonNumber: 2,
      title: 'Liquidity Engineering, Stop Hunts & Session Sweeps',
      summary:
        'See how Asia, London, and New York highs/lows trap breakout traders before the real institutional move begins.',
      realWorldAnalogy:
        'Imagine everyone parking their cars right outside the same narrow gate. Before a convoy leaves, security clears the obvious bottleneck first. In Forex, equal highs and equal lows are where retail stop-losses sit waiting to be swept.',
      content: [
        'Liquidity is fuel for institutional orders. Clean double tops (Buy-Side Liquidity) and double bottoms (Sell-Side Liquidity) attract thousands of retail stop-loss orders.',
        'During London Open (07:00–09:00 GMT) and New York Open (13:00–15:00 GMT), price often spikes above the Asian Range high or below the Asian Range low, triggers those stops, and immediately snaps back in the opposite direction.',
        'Instead of getting trapped as liquidity, NASGOD traders wait for the sweep + displacement close, then enter on the pullback.',
      ],
      keyTakeaways: [
        'Never enter blindly into clean equal highs/lows—expect a liquidity sweep first.',
        'Mark Asian Session High & Low before London Open every single day.',
        'A sweep + quick candle close back inside range signals institutional reversal.',
      ],
      visualType: 'candlestick',
      xpReward: 120,
      estimatedMinutes: 14,
    },
    {
      id: 'm5-l3',
      moduleNumber: 6,
      moduleTitle: 'Advance Market Analysis',
      lessonNumber: 3,
      title: 'Multi-Timeframe Top-Down Execution (D1 → H4 → M15)',
      summary:
        'Combine higher-timeframe narrative with sniper M15 entries on Gold (XAU/USD) and NASDAQ (US100).',
      realWorldAnalogy:
        'A pilot uses satellite weather maps (D1/H4) to plan the city-to-city flight path, then uses cockpit runway instruments (M15) only for the final landing.',
      content: [
        'Step 1 (Daily & 4-Hour): Identify the dominant weekly narrative, draw-on-liquidity target (previous week/day high or low), and key H4 Supply/Demand zones.',
        'Step 2 (1-Hour): Wait for price to reach your H4 zone during London or New York Killzone hours.',
        'Step 3 (15-Minute / 5-Minute): Execute only after a clear M15 Change of Character (CHoCH) + FVG retest, keeping Stop Loss tight behind the sweep extreme and targeting 1:3 to 1:5 R:R.',
      ],
      keyTakeaways: [
        'D1/H4 gives you direction and target; M15 gives you tight invalidation.',
        'Two high-quality 1:3 R:R trades per week outperforms 20 impulsive trades.',
        'Pair every execution with exact lot sizing for prop firm longevity.',
      ],
      visualType: 'risk-reward',
      xpReward: 150,
      estimatedMinutes: 15,
    },
  ],
  quiz: [
    {
      id: 'q5-1',
      question: 'What makes an Institutional Order Block high-probability?',
      options: [
        'It sits inside a sideways choppy range with no displacement',
        'It is the last opposing candle before impulsive displacement and a Break of Structure',
        'It is drawn from a 1-minute chart without checking H4',
        'It requires 3 crossing moving averages',
      ],
      correctIndex: 1,
      explanation: 'Institutional footprints require decisive displacement and a structural BOS after the Order Block.',
    },
    {
      id: 'q5-2',
      question: 'Why do equal highs or equal lows frequently get wicked through right at London or New York open?',
      options: [
        'Retail stop-losses cluster there, creating Buy-Side or Sell-Side Liquidity for institutional fills',
        'Brokers turn off charts for 10 minutes',
        'Spread drops to negative',
        'Trendlines always break randomly',
      ],
      correctIndex: 0,
      explanation: 'Institutions need counterparty liquidity resting above equal highs or below equal lows to fill large orders.',
    },
    {
      id: 'q5-3',
      question: 'In NASGOD top-down execution, what is the primary job of the M15 timeframe?',
      options: [
        'Deciding the monthly macro bias',
        'Refining entry confirmation (CHoCH + FVG) with a tight Stop Loss once price hits an H4 zone',
        'Replacing risk management',
        'Ignoring higher timeframe resistance',
      ],
      correctIndex: 1,
      explanation: 'D1/H4 defines narrative and zones; M15 refines precise entry and invalidation.',
    },
  ],
};

