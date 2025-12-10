import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'ja' ? 'en' : 'ja');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-4 py-2 rounded-lg
               bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700
               hover:border-blue-500 dark:hover:border-blue-500 transition-all
               text-gray-700 dark:text-gray-300 font-semibold shadow-sm"
      title={language === 'ja' ? 'Switch to English' : '日本語に切り替え'}
    >
      <Globe className="w-5 h-5" />
      <span>{language === 'ja' ? 'EN' : '日本語'}</span>
    </button>
  );
};

