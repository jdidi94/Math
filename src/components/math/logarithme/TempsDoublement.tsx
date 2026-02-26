import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export function TempsDoublement() {
  const [rate, setRate] = useState(0.1);
  
  const tempsDoublement = Math.log(2) / rate;

  const generateData = () => {
    const data = [];
    const initialValue = 1;
    for (let t = 0; t <= tempsDoublement * 3; t += 0.5) {
      const value = initialValue * Math.exp(rate * t);
      data.push({ 
        temps: t, 
        valeur: value,
        double1: t === tempsDoublement ? value : null,
        double2: t === tempsDoublement * 2 ? value : null
      });
    }
    return data;
  };

  const data = generateData();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Temps de doublement</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Taux de croissance : {rate.toFixed(3)}
        </label>
        <input
          type="range"
          min="0.01"
          max="0.5"
          step="0.01"
          value={rate}
          onChange={(e) => setRate(parseFloat(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="mb-4 p-3 bg-green-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>Temps de doublement :</strong> T = ln(2) / {rate.toFixed(3)} = {tempsDoublement.toFixed(2)} unités de temps
        </p>
        <p className="text-xs text-gray-600 mt-2">
          💡 Le temps de doublement est le temps nécessaire pour que la quantité double. 
          Il est constant pour une croissance exponentielle.
        </p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="temps" label={{ value: 'Temps', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'Valeur', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <ReferenceLine 
              x={tempsDoublement} 
              stroke="#ef4444" 
              strokeDasharray="5 5" 
              label={{ value: 'Doublement 1', position: 'top' }}
            />
            <ReferenceLine 
              x={tempsDoublement * 2} 
              stroke="#f59e0b" 
              strokeDasharray="5 5" 
              label={{ value: 'Doublement 2', position: 'top' }}
            />
            <Line 
              type="monotone" 
              dataKey="valeur" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="Croissance"
            />
            <Line 
              type="monotone" 
              dataKey={() => 1} 
              stroke="#10b981" 
              strokeWidth={1}
              strokeDasharray="3 3"
              dot={false}
              name="Valeur initiale"
            />
            <Line 
              type="monotone" 
              dataKey={() => 2} 
              stroke="#ef4444" 
              strokeWidth={1}
              strokeDasharray="3 3"
              dot={false}
              name="Double"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

