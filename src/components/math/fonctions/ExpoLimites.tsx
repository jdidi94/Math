import { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';

export function ExpoLimites() {
  const [range, setRange] = useState(6);

  const points = useMemo(() => {
    const xs: number[] = [];
    const ys: number[] = [];
    const step = (2 * range) / 300;
    for (let x = -range; x <= range; x += step) {
      xs.push(x);
      ys.push(Math.exp(x));
    }
    return { xs, ys };
  }, [range]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">Limites de la fonction e^x</h3>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Intervalle d’affichage : [-{range}, {range}]
        </label>
        <input
          type="range"
          min="2"
          max="10"
          step="1"
          value={range}
          onChange={(e) => setRange(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="h-96">
        <Plot
          data={[
            {
              x: points.xs,
              y: points.ys,
              type: 'scatter',
              mode: 'lines',
              name: 'e^x',
              line: { color: '#3b82f6', width: 3 }
            }
          ]}
          layout={{
            title: 'Courbe de e^x',
            xaxis: { title: 'x' },
            yaxis: { title: 'e^x' },
            height: 420,
            showlegend: false
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      <div className="mt-3 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>À retenir :</strong> quand x → −∞, e^x → 0 ; quand x → +∞, e^x → +∞.
        </p>
      </div>
    </div>
  );
}


