import { useState } from 'react';
import Plot from 'react-plotly.js';

interface LimitZoomProps {
  expression: string;
  limitPoint: number;
  limitValue: number;
}

export function LimitZoom({ expression, limitPoint, limitValue }: LimitZoomProps) {
  const [zoomLevel, setZoomLevel] = useState(2);

  // Générer des points autour du point limite
  const generatePoints = (range: number, numPoints: number = 100) => {
    const points: Array<{ x: number; y: number }> = [];
    const step = (2 * range) / numPoints;
    
    for (let i = 0; i <= numPoints; i++) {
      const x = limitPoint - range + i * step;
      if (Math.abs(x - limitPoint) > 0.001) { // Éviter la division par zéro
        try {
          // Évaluer l'expression (simplifié - dans la vraie app, utiliser MathJS)
          let y: number;
          if (expression.includes('sin(x)/x')) {
            y = x === 0 ? 1 : Math.sin(x) / x;
          } else if (expression.includes('(x^2-1)/(x-1)')) {
            y = x === 1 ? 2 : (x * x - 1) / (x - 1);
          } else {
            y = Math.sin(x) / x; // Par défaut
          }
          
          if (isFinite(y)) {
            points.push({ x, y });
          }
        } catch {
          // Ignore les points invalides
        }
      }
    }
    
    return points;
  };

  const range = 1 / Math.pow(2, zoomLevel);
  const points = generatePoints(range, 200);

  const plotData = [
    {
      x: points.map(p => p.x),
      y: points.map(p => p.y),
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: 'Fonction',
      line: { color: '#3b82f6', width: 2 }
    },
    {
      x: [limitPoint],
      y: [limitValue],
      type: 'scatter' as const,
      mode: 'markers' as const,
      name: 'Limite',
      marker: { color: '#10b981', size: 10 }
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Zoom vers la limite</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Niveau de zoom : {zoomLevel}
        </label>
        <input
          type="range"
          min="0"
          max="10"
          value={zoomLevel}
          onChange={(e) => setZoomLevel(parseInt(e.target.value))}
          className="w-full"
        />
        <p className="text-sm text-gray-600 mt-2">
          Intervalle : [{(limitPoint - range).toFixed(4)}, {(limitPoint + range).toFixed(4)}]
        </p>
      </div>

      <div className="h-96">
        <Plot
          data={plotData}
          layout={{
            title: `Limite en x = ${limitPoint}`,
            xaxis: { 
              title: 'x',
              range: [limitPoint - range * 1.1, limitPoint + range * 1.1]
            },
            yaxis: { 
              title: 'f(x)',
              range: [limitValue - range * 1.1, limitValue + range * 1.1]
            },
            height: 400,
            showlegend: true
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          💡 Observez comment la fonction se rapproche de la valeur limite (point vert) 
          lorsque vous zoomez de plus en plus près du point.
        </p>
      </div>
    </div>
  );
}

