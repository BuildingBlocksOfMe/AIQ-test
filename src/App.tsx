import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { LanguageProvider } from './i18n/LanguageContext';
import { TestProvider, useTest } from './contexts/TestContext';
import { StartScreen } from './components/StartScreen';
import { TestScreen } from './components/TestScreen';
import { ResultScreen } from './components/ResultScreen';
import { AnalyticsScreen } from './components/AnalyticsScreen';

const AppContent: React.FC = () => {
  const { state } = useTest();

  switch (state.screen) {
    case 'start':
      return <StartScreen />;
    case 'test':
      return <TestScreen />;
    case 'result':
      return <ResultScreen />;
    case 'analytics':
      return <AnalyticsScreen />;
    default:
      return <StartScreen />;
  }
};

function App() {
  return (
    <LanguageProvider>
      <TestProvider>
        <AppContent />
        <Analytics />
      </TestProvider>
    </LanguageProvider>
  );
}

export default App;
