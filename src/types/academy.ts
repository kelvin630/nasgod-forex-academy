export type NavTab =
  | 'home'
  | 'ai-analyser'
  | 'beginner-course'
  | 'platform-setup'
  | 'mentorship'
  | 'propfirm'
  | 'calculator'
  | 'reviews'
  | 'contact' | 'disclaimer' | 'terms' | 'privacy'
  | 'dashboard';

export type UserRank =
  | 'Rookie'
  | 'Chart Reader'
  | 'Price Action Student'
  | 'NASGOD Certified';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  country?: string;
  rank: UserRank;
  xpPoints: number;
  completedLessons: string[];
  quizScores: Record<string, number>;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonItem {
  id: string;
  moduleNumber: number;
  moduleTitle: string;
  lessonNumber: number;
  title: string;
  summary: string;
  realWorldAnalogy: string;
  content: string[];
  keyTakeaways: string[];
  visualType:
    | 'currency-exchange'
    | 'base-quote'
    | 'bid-ask-spread'
    | 'pip-ruler'
    | 'lot-sizes'
    | 'leverage-margin'
    | 'candlestick'
    | 'support-resistance'
    | 'market-structure'
    | 'risk-survival'
    | 'risk-reward'
    | 'pre-session-routine'
    | 'stop-loss-take-profit'
    | 'mt5-download'
    | 'xm-connect'
    | 'tradingview-setup'
    | 'first-trade'
    | 'none';
  xpReward: number;
  estimatedMinutes: number;
}

export interface CourseModule {
  id: string;
  moduleNumber: number;
  title: string;
  subtitle: string;
  isAdvance?: boolean;
  lessons: LessonItem[];
  quiz: QuizQuestion[];
}

export interface MentorshipBooking {
  id?: string;
  receiptId: string;
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  telegramOrWhatsapp: string;
  country: string;
  experienceLevel: 'Complete Beginner' | 'Intermediate';
  preferredSchedule: string;
  paymentMethod: 'MOMO' | 'Card';
  paymentDetailsSummary: string;
  amountUSD: number;
  status: 'Verified';
  verifiedAt?: string;
  createdAt?: unknown;
}

export interface ReviewItem {
  id: string;
  uid: string;
  authorName: string;
  authorCountry: string;
  category: '1-on-1 Mentorship' | 'Beginner Course' | 'E8 Propfirm';
  rating: number;
  title: string;
  comment: string;
  verifiedStudent: boolean;
  createdAtLabel?: string;
  createdAt?: unknown;
}

export interface ChartAnalysisResult {
  instrumentDetected: string;
  timeframeDetected: string;
  bias: string;
  confidenceNote: string;
  marketStructure: {
    trendState: string;
    summary: string;
    structureEvents: string[];
  };
  institutionalLevels: {
    resistanceZones: string[];
    supportZones: string[];
    supplyDemandAndBreakers: string[];
  };
  liquidityAndCandlesticks: {
    liquiditySweeps: string[];
    candlestickSignals: string[];
  };
  actionableScenario: {
    setupTitle: string;
    entryZone: string;
    invalidationStopLoss: string;
    targetLiquidityTakeProfit: string;
    riskManagementTip: string;
    disclaimer: string;
  };
}
