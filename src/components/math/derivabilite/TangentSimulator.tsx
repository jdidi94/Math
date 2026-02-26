import { useState } from 'react';
import Plot from 'react-plotly.js';

interface TangentSimulatorProps {
  functionExpr: string;
  defaultX?: number;
}

export function TangentSimulator({ functionExpr, defaultX = 1 }: TangentSimulatorProps) {
  const [xValue, setXValue] = useState(defaultX);
  const [h, setH] = useState(0.1);

  // Fonction pour évaluer f(x) - simplifié
  const f = (x: number): number => {
    if (functionExpr.includes('x^2')) {
      return x * x;
    } else if (functionExpr.includes('x^3')) {
      return x * x * x;
    } else if (functionExpr.includes('sin')) {
      return Math.sin(x);
    } else {
      return x * x; // Par défaut
    }
  };

  // Calculer la dérivée numérique
  const derivative = (x: number): number => {
    if (functionExpr.includes('x^2')) {
      return 2 * x;
    } else if (functionExpr.includes('x^3')) {
      return 3 * x * x;
    } else if (functionExpr.includes('sin')) {
      return Math.cos(x);
    } else {
      return 2 * x;
    }
  };

  const fValue = f(xValue);
  const fPrime = derivative(xValue);
  const tangentY = (x: number) => fValue + fPrime * (x - xValue);

  // Générer les points de la fonction
  const generateFunctionPoints = () => {
    const points: Array<{ x: number; y: number }> = [];
    for (let i = -5; i <= 5; i += 0.1) {
      points.push({ x: i, y: f(i) });
    }
    return points;
  };

  // Générer les points de la tangente
  const generateTangentPoints = () => {
    const points: Array<{ x: number; y: number }> = [];
    for (let i = xValue - 2; i <= xValue + 2; i += 0.1) {
      points.push({ x: i, y: tangentY(i) });
    }
    return points;
  };

  const funcPoints = generateFunctionPoints();
  const tangentPoints = generateTangentPoints();

  // Points pour la sécante (approximation de la dérivée)
  const secantPoints = [
    { x: xValue, y: fValue },
    { x: xValue + h, y: f(xValue + h) }
  ];

  const plotData = [
    {
      x: funcPoints.map(p => p.x),
      y: funcPoints.map(p => p.y),
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: 'f(x)',
      line: { color: '#3b82f6', width: 3 }
    },
    {
      x: tangentPoints.map(p => p.x),
      y: tangentPoints.map(p => p.y),
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: 'Tangente',
      line: { color: '#10b981', width: 2, dash: 'dash' }
    },
    {
      x: [xValue],
      y: [fValue],
      type: 'scatter' as const,
      mode: 'markers' as const,
      name: 'Point de contact',
      marker: { color: '#ef4444', size: 10 }
    },
    {
      x: secantPoints.map(p => p.x),
      y: secantPoints.map(p => p.y),
      type: 'scatter' as const,
      mode: 'lines+markers' as const,
      name: 'Sécante (h = ' + h.toFixed(2) + ')',
      line: { color: '#f59e0b', width: 2 }
    }
  ];

  const slopeApprox = (f(xValue + h) - fValue) / h;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Simulateur de tangente</h3>
      
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Position x : {xValue.toFixed(2)}
          </label>
          <input
            type="range"
            min="-3"
            max="3"
            step="0.01"
            value={xValue}
            onChange={(e) => setXValue(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            h (pour la sécante) : {h.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.01"
            max="1"
            step="0.01"
            value={h}
            onChange={(e) => setH(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="mb-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>f({xValue.toFixed(2)}) = {fValue.toFixed(4)}</strong><br />
          <strong>f'({xValue.toFixed(2)}) = {fPrime.toFixed(4)}</strong> (pente de la tangente)<br />
          <strong>Pente approximative (sécante) = {slopeApprox.toFixed(4)}</strong>
        </p>
        <p className="text-xs text-gray-600 mt-2">
          💡 Observez comment la sécante (orange) se rapproche de la tangente (verte) 
          lorsque h diminue.
        </p>
      </div>

      <div className="h-96">
        <Plot
          data={plotData}
          layout={{
            title: 'Fonction et sa tangente',
            xaxis: { title: 'x', range: [-3, 3] },
            yaxis: { title: 'y', range: [-5, 5] },
            height: 400,
            showlegend: true
          }}
          config={{ displayModeBar: false }}
        />
      </div>
    </div>
  );
}

