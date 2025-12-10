import type { Translations } from '../types';

export const en: Translations = {
  common: {
    start: 'Start',
    next: 'Next',
    previous: 'Previous',
    back: 'Back',
    finish: 'Finish',
    home: 'Home',
    loading: 'Loading...',
  },
  
  start: {
    title: 'AIQ Assessment Test',
    subtitle: 'Measure Your AI Proficiency',
    about: 'About This Test',
    aboutDescription: 'This test comprehensively evaluates your knowledge of AI tools, prompt engineering skills, and practical application abilities. It analyzes your strengths and weaknesses and provides specific improvement suggestions.',
    questionCount: 'Questions',
    questionCountValue: '25 questions (Multiple choice & Text input)',
    timeLimit: 'Time Limit',
    timeLimitValue: '20 minutes (Approximate)',
    evaluation: 'Evaluation',
    evaluationValue: 'Comprehensive assessment across 3 areas',
    results: 'Results Analysis',
    resultsValue: 'Detailed analysis with improvement suggestions',
    categories: 'Evaluation Categories',
    categoryAI: 'AI Knowledge (30%)',
    categoryAIDesc: 'Understanding of major AI tools like ChatGPT, Copilot, and Midjourney',
    categoryPrompt: 'Prompt Engineering (40%)',
    categoryPromptDesc: 'Effective prompt creation skills and techniques',
    categoryPractical: 'Practical Scenarios (30%)',
    categoryPracticalDesc: 'AI utilization methods in real-world work and appropriate judgment',
    startTest: 'Start Test',
    viewHistory: 'View Past Results',
  },
  
  test: {
    question: 'Question',
    points: 'pts',
    answered: 'Answered',
    questionList: 'Question List',
    finishTest: 'Finish Test',
    textInputHint: 'Hint: Provide specific answers with relevant keywords',
    timeUpMessage: 'Time is up. Would you like to finish the test?',
  },
  
  result: {
    title: 'Test Complete!',
    subtitle: 'Great work! Let\'s review your results.',
    score: 'Score',
    rank: 'Rank',
    timeSpent: 'Time Spent',
    categoryScores: 'Category Scores',
    strengths: 'Strengths',
    weaknesses: 'Areas for Improvement',
    noStrengths: 'Keep working towards further improvement!',
    noWeaknesses: 'You demonstrate balanced skills across all areas!',
    recommendations: 'Recommendations',
    retakeTest: 'Retake Test',
    viewStats: 'View Statistics',
  },
  
  analytics: {
    title: 'Statistics & Analysis',
    subtitle: 'Review your AIQ test history and growth',
    noData: 'No test history yet',
    noDataMessage: 'Take the test to measure your AI proficiency!',
    avgScore: 'Average Score',
    highScore: 'Highest Score',
    growth: 'Growth Rate',
    totalTests: 'Tests Taken',
    scoreHistory: 'Score Trend',
    testHistory: 'Test History',
    clearHistory: 'Clear History',
    clearConfirm: 'Delete all test history? This action cannot be undone.',
  },
  
  ranks: {
    S: 'AI Master',
    A: 'AI Expert',
    B: 'AI Intermediate',
    C: 'AI Beginner',
    D: 'AI Novice',
  },
  
  categories: {
    'ai-knowledge': 'AI Knowledge',
    'prompt-engineering': 'Prompt Engineering',
    'practical-scenario': 'Practical Scenarios',
  },
};

