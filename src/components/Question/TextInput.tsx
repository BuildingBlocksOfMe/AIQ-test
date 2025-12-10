import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface TextInputProps {
  value?: string;
  onChange: (value: string) => void;
}

export const TextInput: React.FC<TextInputProps> = ({ 
  value = '', 
  onChange 
}) => {
  const { t, language } = useLanguage();
  
  return (
    <div className="space-y-3">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={language === 'ja' ? '回答を入力してください...' : 'Enter your answer...'}
        className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg 
                 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200
                 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200
                 min-h-[150px] resize-y"
        rows={6}
      />
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {t.test.textInputHint}
      </p>
    </div>
  );
};

