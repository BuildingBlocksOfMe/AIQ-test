import React from 'react';
import { Brain, Clock, FileText, TrendingUp, PlayCircle } from 'lucide-react';
import { useTest } from '../contexts/TestContext';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { questions } from '../data/questions';

export const StartScreen: React.FC = () => {
  const { startTest, goToScreen } = useTest();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden relative">
        {/* 言語切り替えボタン */}
        <div className="absolute top-4 right-4 z-10">
          <LanguageSwitcher />
        </div>

        {/* ヘッダー */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12" />
            <h1 className="text-4xl font-bold">{t.start.title}</h1>
          </div>
          <p className="text-center text-blue-100 text-lg">
            {t.start.subtitle}
          </p>
        </div>

        {/* コンテンツ */}
        <div className="p-8 space-y-6">
          {/* テスト概要 */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              {t.start.about}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {t.start.aboutDescription}
            </p>
          </div>

          {/* テスト詳細 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{t.start.questionCount}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.start.questionCountValue.replace('25', questions.length.toString())}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{t.start.timeLimit}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.start.timeLimitValue}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Brain className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{t.start.evaluation}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.start.evaluationValue}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{t.start.results}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.start.resultsValue}
                </p>
              </div>
            </div>
          </div>

          {/* カテゴリー説明 */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              {t.start.categories}
            </h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">①</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{t.start.categoryAI}</span>
                  ：{t.start.categoryAIDesc}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">②</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{t.start.categoryPrompt}</span>
                  ：{t.start.categoryPromptDesc}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">③</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{t.start.categoryPractical}</span>
                  ：{t.start.categoryPracticalDesc}
                </p>
              </div>
            </div>
          </div>

          {/* ボタン */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={startTest}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg
                       font-semibold text-lg flex items-center justify-center gap-2
                       hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105
                       shadow-lg hover:shadow-xl"
            >
              <PlayCircle className="w-6 h-6" />
              {t.start.startTest}
            </button>
            <button
              onClick={() => goToScreen('analytics')}
              className="px-6 py-4 rounded-lg border-2 border-gray-300 dark:border-gray-600
                       text-gray-700 dark:text-gray-300 font-semibold
                       hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
            >
              {t.start.viewHistory}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
