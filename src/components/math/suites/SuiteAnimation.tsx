import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SuiteAnimationProps {
  limit: number;
  initialValue: number;
  convergenceRate: number;
}

export function SuiteAnimation({ limit, initialValue, convergenceRate }: SuiteAnimationProps) {
  const [currentTerm, setCurrentTerm] = useState(0);
  const [points, setPoints] = useState<Array<{ n: number; value: number }>>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setCurrentTerm((prev) => {
          const next = prev + 1;
          const value = limit + (initialValue - limit) * Math.pow(convergenceRate, next);
          
          setPoints((prevPoints) => [
            ...prevPoints,
            { n: next, value }
          ]);
          
          if (Math.abs(value - limit) < 0.001) {
            setIsAnimating(false);
            return next;
          }
          
          return next;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [isAnimating, limit, initialValue, convergenceRate]);

  const handleStart = () => {
    setPoints([{ n: 0, value: initialValue }]);
    setCurrentTerm(0);
    setIsAnimating(true);
  };

  const handleReset = () => {
    setIsAnimating(false);
    setPoints([]);
    setCurrentTerm(0);
  };

  const chartData = points.length > 0 ? points : [{ n: 0, value: initialValue }];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Animation de convergence</h3>
      
      <div className="mb-4 flex gap-4">
        <button
          onClick={handleStart}
          disabled={isAnimating}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          Démarrer l'animation
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
        >
          Réinitialiser
        </button>
      </div>

      <div className="mb-4">
        <p className="text-gray-700">
          Terme actuel : <span className="font-bold">{currentTerm}</span> | 
          Valeur : <span className="font-bold">{points[points.length - 1]?.value.toFixed(4) || initialValue.toFixed(4)}</span> | 
          Limite : <span className="font-bold text-green-600">{limit.toFixed(4)}</span>
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Distance à la limite : {Math.abs((points[points.length - 1]?.value || initialValue) - limit).toFixed(6)}
        </p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="n" label={{ value: 'n', position: 'insideBottom', offset: -5 }} />
            <YAxis 
              domain={[Math.min(limit - 1, initialValue - 1), Math.max(limit + 1, initialValue + 1)]}
              label={{ value: 'u_n', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey={() => limit} 
              stroke="#10b981" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          💡 Observez comment les points se rapprochent progressivement de la limite (ligne verte en pointillés).
        </p>
      </div>
    </div>
  );
}

