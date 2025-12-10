import type { Question, Answer, CategoryScore, Rank, RankInfo } from '../types';
import { questions } from '../data/questions';

// ランク定義（titleは動的に翻訳から取得）
export const rankInfos: RankInfo[] = [
  { rank: 'S', title: 'AI Master', minScore: 90, maxScore: 100, color: 'text-yellow-500' },
  { rank: 'A', title: 'AI Expert', minScore: 80, maxScore: 89, color: 'text-green-500' },
  { rank: 'B', title: 'AI Intermediate', minScore: 70, maxScore: 79, color: 'text-blue-500' },
  { rank: 'C', title: 'AI Beginner', minScore: 60, maxScore: 69, color: 'text-purple-500' },
  { rank: 'D', title: 'AI Novice', minScore: 0, maxScore: 59, color: 'text-gray-500' },
];

// テキスト回答の採点（キーワードベース）
export const scoreTextAnswer = (question: Question, textAnswer: string): number => {
  if (!question.keywords || question.keywords.length === 0) {
    return 0;
  }

  const answer = textAnswer.toLowerCase();
  let matchCount = 0;

  for (const keyword of question.keywords) {
    if (answer.includes(keyword.toLowerCase())) {
      matchCount++;
    }
  }

  // マッチ率に応じてスコアを計算
  const matchRate = matchCount / question.keywords.length;
  
  if (matchRate >= 0.6) {
    return question.points; // 60%以上のキーワードマッチで満点
  } else if (matchRate >= 0.4) {
    return Math.floor(question.points * 0.75); // 40-59%で75%の点数
  } else if (matchRate >= 0.2) {
    return Math.floor(question.points * 0.5); // 20-39%で50%の点数
  } else if (matchRate > 0) {
    return Math.floor(question.points * 0.25); // 1-19%で25%の点数
  }

  return 0;
};

// 単一の回答を採点
export const scoreAnswer = (question: Question, selectedOptionId?: string, textAnswer?: string): Answer => {
  let isCorrect = false;
  let points = 0;

  if (question.type === 'multiple-choice' && selectedOptionId) {
    const selectedOption = question.options?.find(opt => opt.id === selectedOptionId);
    isCorrect = selectedOption?.isCorrect || false;
    points = isCorrect ? question.points : 0;
  } else if (question.type === 'text-input' && textAnswer) {
    points = scoreTextAnswer(question, textAnswer);
    isCorrect = points > 0;
  }

  return {
    questionId: question.id,
    selectedOptionId,
    textAnswer,
    isCorrect,
    points,
  };
};

// カテゴリー別スコアを計算
export const calculateCategoryScores = (answers: Answer[]): CategoryScore[] => {
  const categories = ['ai-knowledge', 'prompt-engineering', 'practical-scenario'] as const;
  const categoryScores: CategoryScore[] = [];

  for (const category of categories) {
    const categoryQuestions = questions.filter(q => q.category === category);
    const maxScore = categoryQuestions.reduce((sum, q) => sum + q.points, 0);
    
    const score = answers
      .filter(a => {
        const question = questions.find(q => q.id === a.questionId);
        return question?.category === category;
      })
      .reduce((sum, a) => sum + a.points, 0);

    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    categoryScores.push({
      category,
      score,
      maxScore,
      percentage,
    });
  }

  return categoryScores;
};

// スコアからランクを決定
export const getRank = (percentage: number): Rank => {
  for (const rankInfo of rankInfos) {
    if (percentage >= rankInfo.minScore && percentage <= rankInfo.maxScore) {
      return rankInfo.rank;
    }
  }
  return 'D';
};

// ランク情報を取得（翻訳対応版）
export const getRankInfo = (rank: Rank, translations?: any): RankInfo => {
  const baseInfo = rankInfos.find(r => r.rank === rank) || rankInfos[rankInfos.length - 1];
  
  // 翻訳がある場合はtitleを上書き
  if (translations && translations.ranks) {
    return {
      ...baseInfo,
      title: translations.ranks[rank] || baseInfo.title,
    };
  }
  
  return baseInfo;
};

// 総合スコアを計算
export const calculateTotalScore = (answers: Answer[]): { score: number; maxScore: number; percentage: number } => {
  const maxScore = questions.reduce((sum, q) => sum + q.points, 0);
  const score = answers.reduce((sum, a) => sum + a.points, 0);
  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

  return { score, maxScore, percentage };
};

