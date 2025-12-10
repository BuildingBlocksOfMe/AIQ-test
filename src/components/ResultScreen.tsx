import React from 'react';
import { Trophy, TrendingUp, TrendingDown, RefreshCw, BarChart3, Home } from 'lucide-react';
import { useTest } from '../contexts/TestContext';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { RadarChart } from './RadarChart';
import { getRankInfo } from '../utils/scoring';
import { performAnalysis, getCategoryName } from '../utils/analysis';

export const ResultScreen: React.FC = () => {
  const { state, resetTest, goToScreen } = useTest();
  const { t } = useLanguage();

  if (!state.testResult) {
    return null;
  }

  const { testResult } = state;
  const rankInfo = getRankInfo(testResult.rank, t);
  const analysis = performAnalysis(testResult.categoryScores);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4 py-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* 言語切り替え */}
        <div className="flex justify-end">
          <LanguageSwitcher />
        </div>

        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            {t.result.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t.result.subtitle}
          </p>
        </div>

        {/* スコアカード */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br ${
              testResult.rank === 'S' ? 'from-yellow-400 to-orange-500' :
              testResult.rank === 'A' ? 'from-green-400 to-emerald-500' :
              testResult.rank === 'B' ? 'from-blue-400 to-cyan-500' :
              testResult.rank === 'C' ? 'from-purple-400 to-pink-500' :
              'from-gray-400 to-gray-500'
            } mb-4 shadow-lg`}>
              <span className="text-6xl font-bold text-white">
                {testResult.rank}
              </span>
            </div>
            <h2 className={`text-3xl font-bold mb-2 ${rankInfo.color}`}>
              {rankInfo.title}
            </h2>
            <div className="flex items-center justify-center gap-4 text-gray-600 dark:text-gray-400">
              <span className="text-5xl font-bold text-gray-800 dark:text-gray-100">
                {testResult.percentage}
              </span>
              <div className="text-left">
                <div className="text-sm">{t.test.points}</div>
                <div className="text-xs">
                  {testResult.totalScore}/{testResult.maxScore}
                </div>
              </div>
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              {t.result.timeSpent}: {formatTime(testResult.timeSpent)}
            </p>
          </div>

          {/* カテゴリー別スコア */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6" />
              {t.result.categoryScores}
            </h3>
            <RadarChart categoryScores={testResult.categoryScores} />
          </div>

          {/* 強みと弱み */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* 強み */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
              <h3 className="text-lg font-bold text-green-800 dark:text-green-300 mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                {t.result.strengths}
              </h3>
              {analysis.strengths.length > 0 ? (
                <ul className="space-y-2">
                  {analysis.strengths.map((strength) => (
                    <li key={strength} className="flex items-center gap-2 text-green-700 dark:text-green-400">
                      <Trophy className="w-4 h-4" />
                      {getCategoryName(strength, t)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-green-700 dark:text-green-400 text-sm">
                  {t.result.noStrengths}
                </p>
              )}
            </div>

            {/* 弱み */}
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6">
              <h3 className="text-lg font-bold text-orange-800 dark:text-orange-300 mb-3 flex items-center gap-2">
                <TrendingDown className="w-5 h-5" />
                {t.result.weaknesses}
              </h3>
              {analysis.weaknesses.length > 0 ? (
                <ul className="space-y-2">
                  {analysis.weaknesses.map((weakness) => (
                    <li key={weakness} className="flex items-center gap-2 text-orange-700 dark:text-orange-400">
                      <span>•</span>
                      {getCategoryName(weakness, t)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-orange-700 dark:text-orange-400 text-sm">
                  {t.result.noWeaknesses}
                </p>
              )}
            </div>
          </div>

          {/* 改善提案 */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
            <h3 className="text-lg font-bold text-blue-800 dark:text-blue-300 mb-3">
              {t.result.recommendations}
            </h3>
            <ul className="space-y-3">
              {analysis.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-3 text-blue-700 dark:text-blue-400">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-200 dark:bg-blue-800 rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="flex-1 text-sm">{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* アクションボタン */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={resetTest}
            className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold
                     hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            <RefreshCw className="w-5 h-5" />
            {t.result.retakeTest}
          </button>
          <button
            onClick={() => goToScreen('analytics')}
            className="flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-lg font-semibold
                     hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            <BarChart3 className="w-5 h-5" />
            {t.result.viewStats}
          </button>
          <button
            onClick={() => goToScreen('start')}
            className="flex items-center gap-2 px-8 py-4 bg-gray-600 text-white rounded-lg font-semibold
                     hover:bg-gray-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Home className="w-5 h-5" />
            {t.common.home}
          </button>
        </div>
      </div>
    </div>
  );
};
