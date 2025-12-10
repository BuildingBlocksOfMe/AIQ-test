export type Language = 'ja' | 'en';

export interface Translations {
  // 共通
  common: {
    start: string;
    next: string;
    previous: string;
    back: string;
    finish: string;
    home: string;
    loading: string;
  };
  
  // スタート画面
  start: {
    title: string;
    subtitle: string;
    about: string;
    aboutDescription: string;
    questionCount: string;
    questionCountValue: string;
    timeLimit: string;
    timeLimitValue: string;
    evaluation: string;
    evaluationValue: string;
    results: string;
    resultsValue: string;
    categories: string;
    categoryAI: string;
    categoryAIDesc: string;
    categoryPrompt: string;
    categoryPromptDesc: string;
    categoryPractical: string;
    categoryPracticalDesc: string;
    startTest: string;
    viewHistory: string;
  };
  
  // テスト画面
  test: {
    question: string;
    points: string;
    answered: string;
    questionList: string;
    finishTest: string;
    textInputHint: string;
    timeUpMessage: string;
  };
  
  // 結果画面
  result: {
    title: string;
    subtitle: string;
    score: string;
    rank: string;
    timeSpent: string;
    categoryScores: string;
    strengths: string;
    weaknesses: string;
    noStrengths: string;
    noWeaknesses: string;
    recommendations: string;
    retakeTest: string;
    viewStats: string;
  };
  
  // 統計画面
  analytics: {
    title: string;
    subtitle: string;
    noData: string;
    noDataMessage: string;
    avgScore: string;
    highScore: string;
    growth: string;
    totalTests: string;
    scoreHistory: string;
    testHistory: string;
    clearHistory: string;
    clearConfirm: string;
  };
  
  // ランク
  ranks: {
    S: string;
    A: string;
    B: string;
    C: string;
    D: string;
  };
  
  // カテゴリー名
  categories: {
    'ai-knowledge': string;
    'prompt-engineering': string;
    'practical-scenario': string;
  };
}

