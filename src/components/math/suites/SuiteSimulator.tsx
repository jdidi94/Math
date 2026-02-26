import { useState, useMemo } from 'react';
import { InteractiveGraph } from '../InteractiveGraph';
import { MathDisplay } from '../MathDisplay';

interface SuiteSimulatorProps {
  type: 'arithmetic' | 'geometric';
}

export function SuiteSimulator({ type }: SuiteSimulatorProps) {
  const [firstTerm, setFirstTerm] = useState(1);
  const [reason, setReason] = useState(0.5);
  const [numTerms, setNumTerms] = useState(20);

  const suiteData = useMemo(() => {
    const points: Array<{ x: number; y: number }> = [];
    
    for (let n = 0; n < numTerms; n++) {
      let value: number;
      if (type === 'arithmetic') {
        value = firstTerm + n * reason;
      } else {
        value = firstTerm * Math.pow(reason, n);
      }
      points.push({ x: n, y: value });
    }
    
    return points;
  }, [firstTerm, reason, numTerms, type]);

  const isConvergent = type === 'geometric' && Math.abs(reason) < 1;
  const limit = type === 'geometric' && isConvergent ? 0 : undefined;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">
        Simulateur de suite {type === 'arithmetic' ? 'arithmétique' : 'géométrique'}
      </h3>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Premier terme (u₀)
          </label>
          <input
            type="number"
            value={firstTerm}
            onChange={(e) => setFirstTerm(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            step="0.1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {type === 'arithmetic' ? 'Raison (r)' : 'Raison (q)'}
          </label>
          <input
            type="number"
            value={reason}
            onChange={(e) => setReason(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            step="0.1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre de termes
          </label>
          <input
            type="number"
            value={numTerms}
            onChange={(e) => setNumTerms(parseInt(e.target.value) || 10)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            min="5"
            max="50"
          />
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-700 mb-2">
          Formule : {type === 'arithmetic' ? (
            <MathDisplay expression="u_n = u_0 + n \times r" />
          ) : (
            <MathDisplay expression="u_n = u_0 \times q^n" />
          )}
        </p>
        {isConvergent && (
          <p className="text-green-600 font-semibold">
            ✅ Suite convergente vers {limit}
          </p>
        )}
        {type === 'geometric' && !isConvergent && (
          <p className="text-red-600 font-semibold">
            ❌ Suite divergente (|q| ≥ 1)
          </p>
        )}
      </div>

      <InteractiveGraph 
        data={suiteData}
        title={`Suite ${type === 'arithmetic' ? 'arithmétique' : 'géométrique'}`}
        xLabel="n (rang)"
        yLabel="u_n"
      />
    </div>
  );
}

