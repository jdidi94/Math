import { useState } from 'react';
import { EquationParser } from '../../utils/equationParser';
import { MathDisplay } from './MathDisplay';

interface EquationExplainerProps {
  equation: string;
  title?: string;
}

export function EquationExplainer({ equation, title = "Explication de l'équation" }: EquationExplainerProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const parts = EquationParser.parse(equation);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 my-4">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-blue-900">{title}</h4>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          {isExpanded ? 'Masquer' : 'Afficher'} l'explication
        </button>
      </div>
      
      <div className="mt-2">
        <MathDisplay expression={equation} block />
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-2">
          <h5 className="font-semibold text-blue-800">Décomposition :</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {parts.map((part, idx) => (
              <div
                key={idx}
                className={`p-2 rounded ${
                  part.type === 'constant' ? 'bg-yellow-100' :
                  part.type === 'variable' ? 'bg-green-100' :
                  part.type === 'operator' ? 'bg-red-100' :
                  'bg-purple-100'
                }`}
              >
                <span className="font-mono font-semibold">{part.value}</span>
                <span className="ml-2 text-sm text-gray-700">{part.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

