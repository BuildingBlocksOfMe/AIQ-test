import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useTest } from '../contexts/TestContext';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MultipleChoice } from './Question/MultipleChoice';
import { TextInput } from './Question/TextInput';
import { Timer } from './Timer';
import { ProgressBar } from './ProgressBar';
import { questions } from '../data/questions';
import { getCategoryName } from '../utils/analysis';

export const TestScreen: React.FC = () => {
  const { 
    state, 
    currentQuestion, 
    submitAnswer, 
    goToNextQuestion, 
    goToPreviousQuestion,
    finishTest,
    getAnswer 
  } = useTest();
  
  const { t } = useLanguage();

  const [selectedOption, setSelectedOption] = useState<string | undefined>();
  const [textAnswer, setTextAnswer] = useState<string>('');

  // 現在の問題の回答を読み込む
  useEffect(() => {
    if (currentQuestion) {
      const existingAnswer = getAnswer(currentQuestion.id);
      setSelectedOption(existingAnswer?.selectedOptionId);
      setTextAnswer(existingAnswer?.textAnswer || '');
    }
  }, [currentQuestion, getAnswer]);

  if (!currentQuestion || !state.startTime) {
    return null;
  }

  const handleSelectOption = (optionId: string) => {
    setSelectedOption(optionId);
    submitAnswer(optionId, undefined);
  };

  const handleTextChange = (value: string) => {
    setTextAnswer(value);
    submitAnswer(undefined, value);
  };

  const handleNext = () => {
    if (state.currentQuestionIndex === questions.length - 1) {
      // 最後の問題
      const allAnswered = questions.every(q => getAnswer(q.id) !== undefined);
      if (allAnswered || confirm(t.test.timeUpMessage)) {
        finishTest();
      }
    } else {
      goToNextQuestion();
    }
  };

  const handlePrevious = () => {
    goToPreviousQuestion();
  };

  const isFirstQuestion = state.currentQuestionIndex === 0;
  const isLastQuestion = state.currentQuestionIndex === questions.length - 1;
  const hasAnswer = getAnswer(currentQuestion.id) !== undefined;

  const categoryName = getCategoryName(currentQuestion.category, t);
  const categoryColors: Record<string, string> = {
    [t.categories['ai-knowledge']]: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    [t.categories['prompt-engineering']]: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    [t.categories['practical-scenario']]: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-4">
          <div className="flex justify-between items-center mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${categoryColors[categoryName] || categoryColors[t.categories['ai-knowledge']]}`}>
              {categoryName}
            </span>
            <div className="flex items-center gap-3">
              <Timer 
                startTime={state.startTime} 
                onTimeUp={() => {
                  if (confirm(t.test.timeUpMessage)) {
                    finishTest();
                  }
                }}
              />
              <LanguageSwitcher />
            </div>
          </div>
          <ProgressBar 
            current={state.currentQuestionIndex + 1} 
            total={questions.length} 
          />
        </div>

        {/* 問題カード */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-4">
          <div className="mb-6">
            <div className="flex items-start gap-3 mb-4">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                {state.currentQuestionIndex + 1}
              </span>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 flex-1">
                {currentQuestion.question}
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 ml-11">
              <span>{currentQuestion.points}{t.test.points}</span>
              {hasAnswer && (
                <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  {t.test.answered}
                </span>
              )}
            </div>
          </div>

          {/* 回答エリア */}
          <div className="ml-11">
            {currentQuestion.type === 'multiple-choice' ? (
              <MultipleChoice
                question={currentQuestion}
                selectedOptionId={selectedOption}
                onSelect={handleSelectOption}
              />
            ) : (
              <TextInput
                value={textAnswer}
                onChange={handleTextChange}
              />
            )}
          </div>
        </div>

        {/* ナビゲーション */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={isFirstQuestion}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              isFirstQuestion
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-md'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            {t.common.previous}
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold
                     bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-md"
          >
            {isLastQuestion ? t.test.finishTest : t.common.next}
            {!isLastQuestion && <ChevronRight className="w-5 h-5" />}
          </button>
        </div>

        {/* 問題一覧（クイックジャンプ） */}
        <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            {t.test.questionList}
          </h3>
          <div className="grid grid-cols-10 gap-2">
            {questions.map((q, index) => {
              const answer = getAnswer(q.id);
              const isCurrent = index === state.currentQuestionIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    const diff = index - state.currentQuestionIndex;
                    if (diff > 0) {
                      for (let i = 0; i < diff; i++) goToNextQuestion();
                    } else if (diff < 0) {
                      for (let i = 0; i < -diff; i++) goToPreviousQuestion();
                    }
                  }}
                  className={`aspect-square rounded-lg font-semibold text-sm transition-all ${
                    isCurrent
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : answer
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 hover:bg-green-200'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
