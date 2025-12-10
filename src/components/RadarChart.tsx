import React from 'react';
import type { CategoryScore } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getCategoryName } from '../utils/analysis';

interface RadarChartProps {
  categoryScores: CategoryScore[];
}

export const RadarChart: React.FC<RadarChartProps> = ({ categoryScores }) => {
  const { t } = useLanguage();
  
  // シンプルな棒グラフ版（レーダーチャートの代替）
  return (
    <div className="space-y-4">
      {categoryScores.map((cs) => (
        <div key={cs.category} className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {getCategoryName(cs.category, t)}
            </span>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
              {cs.percentage}%
            </span>
          </div>
          <div className="w-full h-8 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ease-out flex items-center justify-end pr-3 ${
                cs.percentage >= 75
                  ? 'bg-green-500'
                  : cs.percentage >= 60
                  ? 'bg-blue-500'
                  : cs.percentage >= 40
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${cs.percentage}%` }}
            >
              {cs.percentage > 15 && (
                <span className="text-xs font-bold text-white">
                  {cs.score}/{cs.maxScore}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

