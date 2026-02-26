import { useState } from 'react';
import type { ExplanationLevel, Explanation } from '../../types/pedagogie';

interface SimpleExplanationProps {
  explanation: Explanation;
  className?: string;
}

export function SimpleExplanation({ explanation, className = '' }: SimpleExplanationProps) {
  const [level, setLevel] = useState<ExplanationLevel>('simple');

  return (
    <div className={`bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-gray-800">Explication</h4>
        <div className="flex gap-2">
          <button
            onClick={() => setLevel('simple')}
            className={`px-3 py-1 rounded-md transition-colors ${
              level === 'simple'
                ? 'bg-blue-600 text-white font-semibold'
                : 'bg-white text-gray-700 hover:bg-blue-100'
            }`}
          >
            🧒 Version simple
          </button>
          <button
            onClick={() => setLevel('advanced')}
            className={`px-3 py-1 rounded-md transition-colors ${
              level === 'advanced'
                ? 'bg-purple-600 text-white font-semibold'
                : 'bg-white text-gray-700 hover:bg-purple-100'
            }`}
          >
            🎓 Version avancée
          </button>
        </div>
      </div>
      <div className="text-gray-700 leading-relaxed">
        {level === 'simple' ? explanation.simple : explanation.advanced}
      </div>
    </div>
  );
}

