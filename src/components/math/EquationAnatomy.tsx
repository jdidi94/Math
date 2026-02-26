import { useState } from 'react';
import { EquationParser } from '../../utils/equationParser';
import { MathDisplay } from './MathDisplay';

interface EquationAnatomyProps {
  equation: string;
}

export function EquationAnatomy({ equation }: EquationAnatomyProps) {
  const [isOpen, setIsOpen] = useState(false);
  const parts = EquationParser.parse(equation);

  const groupedParts = {
    constants: parts.filter(p => p.type === 'constant'),
    variables: parts.filter(p => p.type === 'variable'),
    operators: parts.filter(p => p.type === 'operator'),
    functions: parts.filter(p => p.type === 'function')
  };

  return (
    <div className="my-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors"
      >
        <span>🔬</span>
        <span className="font-semibold">Anatomie de l'équation</span>
      </button>

      {isOpen && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg shadow-md">
          <div className="mb-4">
            <MathDisplay expression={equation} block />
          </div>

          <div className="space-y-4">
            {groupedParts.constants.length > 0 && (
              <div>
                <h4 className="font-semibold text-yellow-800 mb-2">📊 Constantes :</h4>
                <div className="flex flex-wrap gap-2">
                  {groupedParts.constants.map((part, idx) => (
                    <span key={idx} className="px-3 py-1 bg-yellow-100 rounded">
                      {part.value} <span className="text-sm text-gray-600">({part.description})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {groupedParts.variables.length > 0 && (
              <div>
                <h4 className="font-semibold text-green-800 mb-2">🔤 Variables :</h4>
                <div className="flex flex-wrap gap-2">
                  {groupedParts.variables.map((part, idx) => (
                    <span key={idx} className="px-3 py-1 bg-green-100 rounded">
                      {part.value} <span className="text-sm text-gray-600">({part.description})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {groupedParts.operators.length > 0 && (
              <div>
                <h4 className="font-semibold text-red-800 mb-2">⚙️ Opérateurs :</h4>
                <div className="flex flex-wrap gap-2">
                  {groupedParts.operators.map((part, idx) => (
                    <span key={idx} className="px-3 py-1 bg-red-100 rounded">
                      {part.value} <span className="text-sm text-gray-600">({part.description})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {groupedParts.functions.length > 0 && (
              <div>
                <h4 className="font-semibold text-purple-800 mb-2">🔧 Fonctions :</h4>
                <div className="flex flex-wrap gap-2">
                  {groupedParts.functions.map((part, idx) => (
                    <span key={idx} className="px-3 py-1 bg-purple-100 rounded">
                      {part.value} <span className="text-sm text-gray-600">({part.description})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

