// 問題カテゴリー
export type QuestionCategory = 'ai-knowledge' | 'prompt-engineering' | 'practical-scenario';

// 問題タイプ
export type QuestionType = 'multiple-choice' | 'text-input';

// 選択肢
export interface Option {
  id: string;
  text: string;
  isCorrect?: boolean;
}

// 問題
export interface Question {
  id: string;
  category: QuestionCategory;
  type: QuestionType;
  question: string;
  options?: Option[];
  correctAnswer?: string; // テキスト入力の場合の正解
  keywords?: string[]; // テキスト入力の採点用キーワード
  points: number;
  explanation?: string;
}

// ユーザーの回答
export interface Answer {
  questionId: string;
  selectedOptionId?: string;
  textAnswer?: string;
  isCorrect: boolean;
  points: number;
}

// カテゴリー別スコア
export interface CategoryScore {
  category: QuestionCategory;
  score: number;
  maxScore: number;
  percentage: number;
}

// ランク
export type Rank = 'S' | 'A' | 'B' | 'C' | 'D';

// ランク情報
export interface RankInfo {
  rank: Rank;
  title: string;
  minScore: number;
  maxScore: number;
  color: string;
}

// テスト結果
export interface TestResult {
  id: string;
  date: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  rank: Rank;
  categoryScores: CategoryScore[];
  answers: Answer[];
  timeSpent: number; // 秒単位
}

// 分析結果
export interface Analysis {
  strengths: QuestionCategory[];
  weaknesses: QuestionCategory[];
  recommendations: string[];
}

// アプリの画面
export type Screen = 'start' | 'test' | 'result' | 'analytics';

// テストの状態
export interface TestState {
  screen: Screen;
  currentQuestionIndex: number;
  answers: Map<string, Answer>;
  startTime: number | null;
  endTime: number | null;
  testResult: TestResult | null;
}

