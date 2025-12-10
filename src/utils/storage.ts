import type { TestResult } from '../types';

const STORAGE_KEY = 'aiq-test-results';

// 全てのテスト結果を取得
export const getAllResults = (): TestResult[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load results from storage:', error);
    return [];
  }
};

// テスト結果を保存
export const saveResult = (result: TestResult): void => {
  try {
    const results = getAllResults();
    results.push(result);
    // 最新の10件のみ保持
    const latestResults = results.slice(-10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(latestResults));
  } catch (error) {
    console.error('Failed to save result to storage:', error);
  }
};

// 特定のテスト結果を取得
export const getResultById = (id: string): TestResult | null => {
  const results = getAllResults();
  return results.find(r => r.id === id) || null;
};

// 全てのテスト結果を削除
export const clearAllResults = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear results from storage:', error);
  }
};

// 統計情報を計算
export const calculateStats = (results: TestResult[]) => {
  if (results.length === 0) {
    return {
      averageScore: 0,
      highestScore: 0,
      lowestScore: 0,
      totalTests: 0,
      improvement: 0,
    };
  }

  const scores = results.map(r => r.percentage);
  const averageScore = Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length);
  const highestScore = Math.max(...scores);
  const lowestScore = Math.min(...scores);
  
  // 最新と最古のスコアから改善率を計算
  const improvement = results.length >= 2 
    ? results[results.length - 1].percentage - results[0].percentage 
    : 0;

  return {
    averageScore,
    highestScore,
    lowestScore,
    totalTests: results.length,
    improvement,
  };
};

