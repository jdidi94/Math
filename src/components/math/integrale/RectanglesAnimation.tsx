import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, LineChart } from 'recharts';

interface RectanglesAnimationProps {
  functionExpr: string;
  a: number;
  b: number;
}

export function RectanglesAnimation({ functionExpr, a, b }: RectanglesAnimationProps) {
  const [numRectangles, setNumRectangles] = useState(5);

  // Fonction simplifiée
  const f = (x: number): number => {
    if (functionExpr.includes('x^2')) {
      return x * x;
    } else if (functionExpr.includes('x')) {
      return x;
    } else {
      return x * x; // Par défaut
    }
  };

  const width = (b - a) / numRectangles;
  const rectangles = [];
  let totalArea = 0;

  for (let i = 0; i < numRectangles; i++) {
    const x = a + i * width;
    const height = f(x + width / 2); // Méthode du point milieu
    const area = width * height;
    totalArea += area;
    
    rectangles.push({
      x: x + width / 2,
      width: width,
      height: height,
      area: area
    });
  }

  // Générer les points de la fonction pour le graphique
  const functionPoints = [];
  for (let x = a; x <= b; x += 0.1) {
    functionPoints.push({ x, y: f(x) });
  }

  const exactIntegral = functionExpr.includes('x^2') 
    ? (b * b * b / 3) - (a * a * a / 3)
    : (b * b / 2) - (a * a / 2);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Méthode des rectangles</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nombre de rectangles : {numRectangles}
        </label>
        <input
          type="range"
          min="5"
          max="100"
          step="5"
          value={numRectangles}
          onChange={(e) => setNumRectangles(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="mb-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>Aire approximative :</strong> {totalArea.toFixed(4)}<br />
          <strong>Aire exacte :</strong> {exactIntegral.toFixed(4)}<br />
          <strong>Erreur :</strong> {Math.abs(totalArea - exactIntegral).toFixed(4)}
        </p>
        <p className="text-xs text-gray-600 mt-2">
          💡 Plus il y a de rectangles, plus l'approximation est précise.
        </p>
      </div>

      <div className="h-64 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rectangles}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="x" label={{ value: 'x', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'f(x)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Bar dataKey="height" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={functionPoints}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="x" label={{ value: 'x', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'f(x)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Line type="monotone" dataKey="y" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

