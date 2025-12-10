import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Screen, TestState, Answer, TestResult, Question } from '../types';
import { questions } from '../data/questions';
import { scoreAnswer, calculateCategoryScores, calculateTotalScore, getRank } from '../utils/scoring';
import { saveResult } from '../utils/storage';

interface TestContextType {
  state: TestState;
  currentQuestion: Question | null;
  startTest: () => void;
  submitAnswer: (selectedOptionId?: string, textAnswer?: string) => void;
  goToNextQuestion: () => void;
  goToPreviousQuestion: () => void;
  goToQuestion: (index: number) => void;
  finishTest: () => void;
  goToScreen: (screen: Screen) => void;
  resetTest: () => void;
  getAnswer: (questionId: string) => Answer | undefined;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export const useTest = () => {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error('useTest must be used within a TestProvider');
  }
  return context;
};

interface TestProviderProps {
  children: ReactNode;
}

export const TestProvider: React.FC<TestProviderProps> = ({ children }) => {
  const [state, setState] = useState<TestState>({
    screen: 'start',
    currentQuestionIndex: 0,
    answers: new Map(),
    startTime: null,
    endTime: null,
    testResult: null,
  });

  const currentQuestion = state.currentQuestionIndex < questions.length 
    ? questions[state.currentQuestionIndex] 
    : null;

  const startTest = () => {
    setState({
      screen: 'test',
      currentQuestionIndex: 0,
      answers: new Map(),
      startTime: Date.now(),
      endTime: null,
      testResult: null,
    });
  };

  const submitAnswer = (selectedOptionId?: string, textAnswer?: string) => {
    if (!currentQuestion) return;

    const answer = scoreAnswer(currentQuestion, selectedOptionId, textAnswer);
    const newAnswers = new Map(state.answers);
    newAnswers.set(currentQuestion.id, answer);

    setState(prev => ({
      ...prev,
      answers: newAnswers,
    }));
  };

  const goToNextQuestion = () => {
    setState(prev => ({
      ...prev,
      currentQuestionIndex: Math.min(prev.currentQuestionIndex + 1, questions.length - 1),
    }));
  };

  const goToPreviousQuestion = () => {
    setState(prev => ({
      ...prev,
      currentQuestionIndex: Math.max(prev.currentQuestionIndex - 1, 0),
    }));
  };

  const goToQuestion = (index: number) => {
    setState(prev => ({
      ...prev,
      currentQuestionIndex: Math.max(0, Math.min(index, questions.length - 1)),
    }));
  };

  const finishTest = () => {
    const endTime = Date.now();
    const answersArray = Array.from(state.answers.values());
    
    const totalScoreData = calculateTotalScore(answersArray);
    const categoryScores = calculateCategoryScores(answersArray);
    const rank = getRank(totalScoreData.percentage);
    
    const timeSpent = state.startTime ? Math.floor((endTime - state.startTime) / 1000) : 0;

    const testResult: TestResult = {
      id: `test-${Date.now()}`,
      date: new Date().toISOString(),
      totalScore: totalScoreData.score,
      maxScore: totalScoreData.maxScore,
      percentage: totalScoreData.percentage,
      rank,
      categoryScores,
      answers: answersArray,
      timeSpent,
    };

    // 結果を保存
    saveResult(testResult);

    setState(prev => ({
      ...prev,
      screen: 'result',
      endTime,
      testResult,
    }));
  };

  const goToScreen = (screen: Screen) => {
    setState(prev => ({
      ...prev,
      screen,
    }));
  };

  const resetTest = () => {
    setState({
      screen: 'start',
      currentQuestionIndex: 0,
      answers: new Map(),
      startTime: null,
      endTime: null,
      testResult: null,
    });
  };

  const getAnswer = (questionId: string): Answer | undefined => {
    return state.answers.get(questionId);
  };

  const value: TestContextType = {
    state,
    currentQuestion,
    startTest,
    submitAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    goToQuestion,
    finishTest,
    goToScreen,
    resetTest,
    getAnswer,
  };

  return <TestContext.Provider value={value}>{children}</TestContext.Provider>;
};

