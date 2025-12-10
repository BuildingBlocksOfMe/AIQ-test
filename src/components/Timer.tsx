import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface TimerProps {
  startTime: number;
  onTimeUp?: () => void;
  maxTime?: number; // 秒単位（デフォルト20分 = 1200秒）
}

export const Timer: React.FC<TimerProps> = ({ 
  startTime, 
  onTimeUp,
  maxTime = 1200 
}) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newElapsed = Math.floor((Date.now() - startTime) / 1000);
      setElapsed(newElapsed);

      if (newElapsed >= maxTime && onTimeUp) {
        onTimeUp();
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime, maxTime, onTimeUp]);

  const remaining = Math.max(0, maxTime - elapsed);
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  const isWarning = remaining <= 300; // 5分以下で警告
  const isCritical = remaining <= 60; // 1分以下で緊急

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg ${
      isCritical 
        ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' 
        : isWarning 
        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
    }`}>
      <Clock className="w-5 h-5" />
      <span>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
};

