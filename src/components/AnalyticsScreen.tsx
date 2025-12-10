import React from 'react';
import { TrendingUp, Calendar, Trophy, Target, Home, Trash2, BarChart3 } from 'lucide-react';
import { useTest } from '../contexts/TestContext';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { getAllResults, calculateStats, clearAllResults } from '../utils/storage';
import { getRankInfo } from '../utils/scoring';

export const AnalyticsScreen: React.FC = () => {
  const { goToScreen } = useTest();
  const { t } = useLanguage();
  const [results, setResults] = React.useState(getAllResults());
  const stats = calculateStats(results);

  const handleClearHistory = () => {
    if (confirm(t.analytics.clearConfirm)) {
      clearAllResults();
      setResults([]);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              {t.analytics.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {t.analytics.subtitle}
            </p>
          </div>
          <LanguageSwitcher />
        </div>

        {results.length === 0 ? (
          /* データがない場合 */
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              {t.analytics.noData}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t.analytics.noDataMessage}
            </p>
            <button
              onClick={() => goToScreen('start')}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold
                       hover:bg-blue-700 transition-all shadow-lg"
            >
              {t.start.startTest}
            </button>
          </div>
        ) : (
          <>
            {/* 統計サマリー */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-gray-600 dark:text-gray-400">{t.analytics.avgScore}</h3>
                </div>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                  {stats.averageScore}{t.test.points}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="font-semibold text-gray-600 dark:text-gray-400">{t.analytics.highScore}</h3>
                </div>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                  {stats.highestScore}{t.test.points}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="font-semibold text-gray-600 dark:text-gray-400">{t.analytics.growth}</h3>
                </div>
                <p className={`text-3xl font-bold ${
                  stats.improvement >= 0 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {stats.improvement >= 0 ? '+' : ''}{stats.improvement}{t.test.points}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="font-semibold text-gray-600 dark:text-gray-400">{t.analytics.totalTests}</h3>
                </div>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                  {stats.totalTests}
                </p>
              </div>
            </div>

            {/* スコア推移グラフ */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                {t.analytics.scoreHistory}
              </h2>
              <div className="relative h-64">
                <div className="absolute inset-0 flex items-end justify-around gap-2 pb-8">
                  {results.map((result, index) => {
                    const height = (result.percentage / 100) * 100;
                    const rankInfo = getRankInfo(result.rank, t);
                    return (
                      <div key={result.id} className="flex-1 flex flex-col items-center gap-2">
                        <div className="relative w-full group">
                          <div
                            className={`w-full rounded-t-lg transition-all hover:opacity-80 cursor-pointer ${
                              result.rank === 'S' ? 'bg-yellow-500' :
                              result.rank === 'A' ? 'bg-green-500' :
                              result.rank === 'B' ? 'bg-blue-500' :
                              result.rank === 'C' ? 'bg-purple-500' :
                              'bg-gray-400'
                            }`}
                            style={{ height: `${height}%`, minHeight: '20px' }}
                          >
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-xs font-bold text-white">
                                {result.percentage}
                              </span>
                            </div>
                          </div>
                          {/* ツールチップ */}
                          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 
                                        opacity-0 group-hover:opacity-100 transition-opacity
                                        bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                            {rankInfo.title}
                          </div>
                        </div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          #{index + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {/* Y軸ラベル */}
                <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>100</span>
                  <span>75</span>
                  <span>50</span>
                  <span>25</span>
                  <span>0</span>
                </div>
              </div>
            </div>

            {/* テスト履歴 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  {t.analytics.testHistory}
                </h2>
                <button
                  onClick={handleClearHistory}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 dark:text-red-400
                           hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  {t.analytics.clearHistory}
                </button>
              </div>
              <div className="space-y-3">
                {[...results].reverse().map((result) => {
                  const rankInfo = getRankInfo(result.rank, t);
                  return (
                    <div
                      key={result.id}
                      className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg
                               hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                          result.rank === 'S' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          result.rank === 'A' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          result.rank === 'B' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          result.rank === 'C' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                          'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
                        }`}>
                          {result.rank}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 dark:text-gray-200">
                            {rankInfo.title}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {formatDate(result.date)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                          {result.percentage}{t.test.points}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {result.totalScore}/{result.maxScore}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* ボタン */}
        <div className="flex gap-4 justify-center mt-8">
          <button
            onClick={() => goToScreen('start')}
            className="flex items-center gap-2 px-8 py-4 bg-gray-600 text-white rounded-lg font-semibold
                     hover:bg-gray-700 transition-all shadow-lg"
          >
            <Home className="w-5 h-5" />
            {t.common.home}
          </button>
        </div>
      </div>
    </div>
  );
};
