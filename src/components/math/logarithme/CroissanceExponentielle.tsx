import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function CroissanceExponentielle() {
  const [initialValue, setInitialValue] = useState(1);
  const [rate, setRate] = useState(0.1);

  const generateData = () => {
    const data = [];
    for (let t = 0; t <= 20; t += 0.5) {
      const exponential = initialValue * Math.exp(rate * t);
      const logValue = Math.log(exponential);
      data.push({ 
        temps: t, 
        exponentielle: exponential,
        logarithme: logValue
      });
    }
    return data;
  };

  const data = generateData();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Simulateur : Croissance exponentielle</h3>
      
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Valeur initiale : {initialValue.toFixed(1)}
          </label>
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={initialValue}
            onChange={(e) => setInitialValue(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Taux de croissance : {rate.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.01"
            max="0.3"
            step="0.01"
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="mb-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>Fonction :</strong> P(t) = {initialValue.toFixed(1)} × e^{rate.toFixed(2)}t<br />
          <strong>Logarithme :</strong> ln(P(t)) = ln({initialValue.toFixed(1)}) + {rate.toFixed(2)}t
        </p>
      </div>

      <div className="h-64 mb-4">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="temps" label={{ value: 'Temps', position: 'insideBottom', offset: -5 }} />
            <YAxis yAxisId="left" label={{ value: 'P(t)', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'ln(P(t))', angle: 90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="exponentielle" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="Croissance exponentielle"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="logarithme" 
              stroke="#10b981" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Logarithme (linéaire)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="p-3 bg-green-50 rounded">
        <p className="text-sm text-gray-700">
          💡 <strong>Observation :</strong> La croissance exponentielle devient une droite 
          lorsqu'on applique le logarithme. C'est pourquoi ln transforme les multiplications en additions.
        </p>
      </div>
    </div>
  );
}

