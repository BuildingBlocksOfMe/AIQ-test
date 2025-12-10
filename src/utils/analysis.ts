import type { CategoryScore, QuestionCategory, Analysis } from '../types';

// カテゴリー名を取得（翻訳対応のため、translationsから取得する必要がある）
export const getCategoryName = (category: QuestionCategory, translations?: any): string => {
  if (translations && translations.categories) {
    return translations.categories[category];
  }
  // フォールバック（翻訳がない場合）
  const names: Record<QuestionCategory, string> = {
    'ai-knowledge': 'AI Knowledge',
    'prompt-engineering': 'Prompt Engineering',
    'practical-scenario': 'Practical Scenarios',
  };
  return names[category];
};

// 強みと弱みを分析
export const analyzeStrengthsAndWeaknesses = (categoryScores: CategoryScore[]): { 
  strengths: QuestionCategory[]; 
  weaknesses: QuestionCategory[] 
} => {
  const sortedScores = [...categoryScores].sort((a, b) => b.percentage - a.percentage);
  
  const strengths: QuestionCategory[] = [];
  const weaknesses: QuestionCategory[] = [];

  for (const categoryScore of sortedScores) {
    if (categoryScore.percentage >= 75) {
      strengths.push(categoryScore.category);
    } else if (categoryScore.percentage < 60) {
      weaknesses.push(categoryScore.category);
    }
  }

  return { strengths, weaknesses };
};

// 改善提案を生成
export const generateRecommendations = (categoryScores: CategoryScore[]): string[] => {
  const recommendations: string[] = [];
  const { weaknesses } = analyzeStrengthsAndWeaknesses(categoryScores);

  if (weaknesses.length === 0) {
    recommendations.push('素晴らしいです！全分野で高いスコアを達成しています。');
    recommendations.push('この調子で最新のAI技術動向をフォローし続けましょう。');
    recommendations.push('実践を通じてさらなるスキル向上を目指しましょう。');
  } else {
    for (const weakness of weaknesses) {
      const categoryName = getCategoryName(weakness);
      
      switch (weakness) {
        case 'ai-knowledge':
          recommendations.push(
            `【${categoryName}】ChatGPT、Copilot、Midjourneyなどの主要AIツールについて学習しましょう。`
          );
          recommendations.push(
            `【${categoryName}】AI関連の用語（LLM、RAG、トークンなど）を理解しましょう。`
          );
          break;
        case 'prompt-engineering':
          recommendations.push(
            `【${categoryName}】効果的なプロンプトの書き方を練習しましょう（具体性、文脈、例の提示）。`
          );
          recommendations.push(
            `【${categoryName}】Few-shot、Chain-of-Thought等の技術を学びましょう。`
          );
          break;
        case 'practical-scenario':
          recommendations.push(
            `【${categoryName}】実際の業務でAIツールを活用する機会を増やしましょう。`
          );
          recommendations.push(
            `【${categoryName}】AIの限界を理解し、適切な確認・検証プロセスを習慣化しましょう。`
          );
          break;
      }
    }
  }

  // 全体的なアドバイス
  const averageScore = categoryScores.reduce((sum, cs) => sum + cs.percentage, 0) / categoryScores.length;
  
  if (averageScore >= 80) {
    recommendations.push('継続的な学習を通じて、AI活用のベストプラクティスを他者と共有しましょう。');
  } else if (averageScore >= 60) {
    recommendations.push('実践を重ねることで、理論的知識を実務スキルに変えていきましょう。');
  } else {
    recommendations.push('まずは基本的なAIツールを日常的に使用することから始めましょう。');
  }

  return recommendations;
};

// 完全な分析を実行
export const performAnalysis = (categoryScores: CategoryScore[]): Analysis => {
  const { strengths, weaknesses } = analyzeStrengthsAndWeaknesses(categoryScores);
  const recommendations = generateRecommendations(categoryScores);

  return {
    strengths,
    weaknesses,
    recommendations,
  };
};

