import React from 'react';
import type { Question, Option } from '../../types';

interface MultipleChoiceProps {
  question: Question;
  selectedOptionId?: string;
  onSelect: (optionId: string) => void;
}

export const MultipleChoice: React.FC<MultipleChoiceProps> = ({ 
  question, 
  selectedOptionId, 
  onSelect 
}) => {
  return (
    <div className="space-y-3">
      {question.options?.map((option: Option) => (
        <button
          key={option.id}
          onClick={() => onSelect(option.id)}
          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
            selectedOptionId === option.id
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedOptionId === option.id
                ? 'border-blue-500 bg-blue-500'
                : 'border-gray-300 dark:border-gray-600'
            }`}>
              {selectedOptionId === option.id && (
                <div className="w-3 h-3 bg-white rounded-full"></div>
              )}
            </div>
            <span className="flex-1 text-gray-800 dark:text-gray-200">
              {option.text}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};

