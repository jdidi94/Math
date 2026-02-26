import { useState } from 'react';
import Plot from 'react-plotly.js';

export function SinXOverX() {
  const [xValue, setXValue] = useState(1);

  // Générer des points pour sin(x)/x
  const generatePoints = () => {
    const points: Array<{ x: number; y: number }> = [];
    const numPoints = 200;
    
    for (let i = -numPoints; i <= numPoints; i++) {
      const x = (i / numPoints) * 10;
      if (x !== 0) {
        const y = Math.sin(x) / x;
        if (isFinite(y)) {
          points.push({ x, y });
        }
      } else {
        points.push({ x: 0, y: 1 }); // Limite en 0
      }
    }
    
    return points;
  };

  const points = generatePoints();
  const currentY = xValue === 0 ? 1 : Math.sin(xValue) / xValue;

  const plotData = [
    {
      x: points.map(p => p.x),
      y: points.map(p => p.y),
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: 'sin(x)/x',
      line: { color: '#3b82f6', width: 2 }
    },
    {
      x: [0],
      y: [1],
      type: 'scatter' as const,
      mode: 'markers' as const,
      name: 'Limite en 0',
      marker: { color: '#10b981', size: 12 }
    },
    {
      x: [xValue],
      y: [currentY],
      type: 'scatter' as const,
      mode: 'markers' as const,
      name: 'Point actuel',
      marker: { color: '#ef4444', size: 10 }
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Démonstration : lim(sin x / x) = 1</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Valeur de x : {xValue.toFixed(4)}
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
        <div className="mt-2 flex gap-4 text-sm">
          <span>sin({xValue.toFixed(4)}) / {xValue.toFixed(4)} = {currentY.toFixed(6)}</span>
          <span className="text-green-600 font-semibold">
            Limite en 0 = 1
          </span>
        </div>
      </div>

      <div className="h-96">
        <Plot
          data={plotData}
          layout={{
            title: 'Fonction sin(x)/x',
            xaxis: { title: 'x', range: [-5, 5] },
            yaxis: { title: 'f(x)', range: [-0.5, 1.5] },
            height: 400,
            showlegend: true
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700 mb-2">
          <strong>Observation :</strong> Lorsque x s'approche de 0, sin(x)/x s'approche de 1.
        </p>
        <p className="text-sm text-gray-700">
          Cette limite est fondamentale en analyse et est utilisée pour dériver les fonctions trigonométriques.
        </p>
      </div>
    </div>
  );
}

