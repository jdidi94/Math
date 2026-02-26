import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function VitesseVoiture() {
  const [time, setTime] = useState(5);

  // Position en fonction du temps : s(t) = t² (exemple)
  const generateData = () => {
    const data = [];
    for (let t = 0; t <= 10; t += 0.5) {
      const position = t * t; // s(t) = t²
      const vitesse = 2 * t; // v(t) = s'(t) = 2t
      data.push({ 
        temps: t, 
        position, 
        vitesse,
        vitesseInstant: t === time ? vitesse : null
      });
    }
    return data;
  };

  const data = generateData();
  const currentPosition = time * time;
  const currentVitesse = 2 * time;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Exemple réel : Vitesse d'une voiture</h3>
      
      <div className="mb-4">
        <p className="text-gray-700 mb-4">
          Imaginez une voiture dont la position (en mètres) en fonction du temps (en secondes) 
          est donnée par <strong>s(t) = t²</strong>. La vitesse instantanée est la dérivée de la position.
        </p>
        
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Temps t : {time.toFixed(1)} secondes
        </label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={time}
          onChange={(e) => setTime(parseFloat(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="mb-4 p-3 bg-green-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>Position à t = {time.toFixed(1)}s :</strong> s({time.toFixed(1)}) = {currentPosition.toFixed(2)} m<br />
          <strong>Vitesse instantanée :</strong> v({time.toFixed(1)}) = s'({time.toFixed(1)}) = {currentVitesse.toFixed(2)} m/s
        </p>
        <p className="text-xs text-gray-600 mt-2">
          💡 La vitesse instantanée est la pente de la tangente à la courbe de position à cet instant.
        </p>
      </div>

      <div className="h-64 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="temps" label={{ value: 'Temps (s)', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'Position (m)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="position" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="Position s(t)"
            />
            <Line 
              type="monotone" 
              dataKey="vitesse" 
              stroke="#10b981" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Vitesse v(t) = s'(t)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>Interprétation :</strong> La dérivée s'(t) représente la vitesse instantanée. 
          C'est la limite du taux de variation de la position lorsque l'intervalle de temps tend vers 0.
        </p>
      </div>
    </div>
  );
}

