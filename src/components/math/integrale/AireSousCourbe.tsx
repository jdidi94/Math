import { useState } from 'react';
import Plot from 'react-plotly.js';

export function AireSousCourbe() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(2);

  // Fonction f(x) = x²
  const f = (x: number) => x * x;
  
  // Intégrale exacte de x² de a à b = (b³ - a³)/3
  const exactIntegral = (b * b * b - a * a * a) / 3;

  // Générer les points de la fonction
  const generateFunctionPoints = () => {
    const points: Array<{ x: number; y: number }> = [];
    for (let x = -1; x <= 3; x += 0.05) {
      points.push({ x, y: f(x) });
    }
    return points;
  };

  // Générer les points pour l'aire sous la courbe
  const generateAreaPoints = () => {
    const points: Array<{ x: number; y: number }> = [];
    for (let x = a; x <= b; x += 0.05) {
      points.push({ x, y: f(x) });
    }
    // Ajouter les points pour fermer la forme
    points.push({ x: b, y: 0 });
    points.push({ x: a, y: 0 });
    return points;
  };

  const funcPoints = generateFunctionPoints();
  const areaPoints = generateAreaPoints();

  const plotData = [
    {
      x: funcPoints.map(p => p.x),
      y: funcPoints.map(p => p.y),
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: 'f(x) = x²',
      line: { color: '#3b82f6', width: 3 }
    },
    {
      x: areaPoints.map(p => p.x),
      y: areaPoints.map(p => p.y),
      type: 'scatter' as const,
      mode: 'lines' as const,
      fill: 'tozeroy',
      name: 'Aire sous la courbe',
      fillcolor: 'rgba(16, 185, 129, 0.3)',
      line: { color: '#10b981', width: 2 }
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Aire sous la courbe</h3>
      
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Borne inférieure a : {a.toFixed(1)}
          </label>
          <input
            type="range"
            min="-1"
            max="2"
            step="0.1"
            value={a}
            onChange={(e) => setA(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Borne supérieure b : {b.toFixed(1)}
          </label>
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="mb-4 p-3 bg-green-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>Intégrale :</strong> ∫<sub>{a.toFixed(1)}</sub><sup>{b.toFixed(1)}</sup> x² dx = {exactIntegral.toFixed(4)}
        </p>
        <p className="text-xs text-gray-600 mt-2">
          💡 L'intégrale représente l'aire de la région sous la courbe entre a et b.
        </p>
      </div>

      <div className="h-96">
        <Plot
          data={plotData}
          layout={{
            title: 'Aire sous la courbe f(x) = x²',
            xaxis: { title: 'x', range: [-1, 3] },
            yaxis: { title: 'f(x)', range: [-0.5, 5] },
            height: 400,
            showlegend: true
          }}
          config={{ displayModeBar: false }}
        />
      </div>
    </div>
  );
}

