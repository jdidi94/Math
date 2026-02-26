import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function ExpoVsLineaire() {
  const [k, setK] = useState(0.3);
  const [a, setA] = useState(1);

  const data = useMemo(() => {
    const points: Array<{ x: number; exp: number; lin: number }> = [];
    for (let x = 0; x <= 10; x += 0.5) {
      points.push({
        x,
        exp: Math.exp(k * x),
        lin: a * x + 1
      });
    }
    return points;
  }, [k, a]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Comparaison : exponentielle vs linéaire</h3>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">k (dans exp(kx)) : {k.toFixed(2)}</label>
          <input
            type="range"
            min="0.05"
            max="0.8"
            step="0.01"
            value={k}
            onChange={(e) => setK(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">a (dans a x + 1) : {a.toFixed(2)}</label>
          <input
            type="range"
            min="0.2"
            max="3"
            step="0.05"
            value={a}
            onChange={(e) => setA(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="x" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="exp" stroke="#3b82f6" strokeWidth={2} dot={false} name="exp(kx)" />
            <Line type="monotone" dataKey="lin" stroke="#10b981" strokeWidth={2} dot={false} name="ax+1" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-sm text-gray-700">
        💡 Quand x grandit, l’exponentielle finit presque toujours par dépasser une croissance linéaire.
      </p>
    </div>
  );
}


