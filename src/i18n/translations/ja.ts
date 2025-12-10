import type { Translations } from '../types';

export const ja: Translations = {
  common: {
    start: '開始',
    next: '次へ',
    previous: '前へ',
    back: '戻る',
    finish: '終了',
    home: 'ホーム',
    loading: '読み込み中...',
  },
  
  start: {
    title: 'AIQ測定テスト',
    subtitle: 'あなたのAI活用度を測定しましょう',
    about: 'テストについて',
    aboutDescription: 'このテストは、AIツールの知識、プロンプトエンジニアリング、実践的な活用スキルを総合的に評価します。あなたの強みと弱みを分析し、具体的な改善提案を提供します。',
    questionCount: '問題数',
    questionCountValue: '全25問（選択式・記述式）',
    timeLimit: '制限時間',
    timeLimitValue: '20分（目安）',
    evaluation: '評価内容',
    evaluationValue: '3分野で総合評価',
    results: '結果分析',
    resultsValue: '詳細な分析と改善提案',
    categories: '評価カテゴリー',
    categoryAI: 'AI知識（30%）',
    categoryAIDesc: 'ChatGPT、Copilot、Midjourneyなどの主要AIツールの理解度',
    categoryPrompt: 'プロンプトエンジニアリング（40%）',
    categoryPromptDesc: '効果的なプロンプト作成能力とテクニック',
    categoryPractical: '実践シナリオ（30%）',
    categoryPracticalDesc: '実務でのAI活用方法と適切な判断力',
    startTest: 'テストを開始',
    viewHistory: '過去の結果を見る',
  },
  
  test: {
    question: '問題',
    points: '点',
    answered: '回答済み',
    questionList: '問題一覧',
    finishTest: 'テストを終了',
    textInputHint: 'ヒント：キーワードを含めた具体的な回答を心がけましょう',
    timeUpMessage: '制限時間が終了しました。テストを終了しますか？',
  },
  
  result: {
    title: 'テスト完了！',
    subtitle: 'お疲れ様でした。あなたの結果を確認しましょう。',
    score: 'スコア',
    rank: 'ランク',
    timeSpent: '所要時間',
    categoryScores: '分野別スコア',
    strengths: '強み',
    weaknesses: '改善ポイント',
    noStrengths: 'さらなる向上を目指しましょう！',
    noWeaknesses: '全分野でバランスよくスキルを発揮しています！',
    recommendations: '改善提案',
    retakeTest: 'もう一度テストする',
    viewStats: '統計を見る',
  },
  
  analytics: {
    title: '統計・分析',
    subtitle: 'あなたのAIQ測定テストの履歴と成長を確認しましょう',
    noData: 'まだテスト履歴がありません',
    noDataMessage: 'テストを受けて、あなたのAI活用度を測定しましょう！',
    avgScore: '平均スコア',
    highScore: '最高スコア',
    growth: '成長率',
    totalTests: '受験回数',
    scoreHistory: 'スコア推移',
    testHistory: 'テスト履歴',
    clearHistory: '履歴を削除',
    clearConfirm: '全てのテスト履歴を削除しますか？この操作は取り消せません。',
  },
  
  ranks: {
    S: 'AI活用マスター',
    A: 'AI活用上級者',
    B: 'AI活用中級者',
    C: 'AI活用初級者',
    D: 'AI活用入門者',
  },
  
  categories: {
    'ai-knowledge': 'AI知識',
    'prompt-engineering': 'プロンプトエンジニアリング',
    'practical-scenario': '実践シナリオ',
  },
};

