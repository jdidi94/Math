import { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';

type PairId = 'exp_ln' | 'cube_cbrt';

function cbrt(x: number) {
  // compat
  return x < 0 ? -Math.pow(-x, 1 / 3) : Math.pow(x, 1 / 3);
}

export function ReciproqueVisualizer() {
  const [pair, setPair] = useState<PairId>('exp_ln');

  const plot = useMemo(() => {
    if (pair === 'exp_ln') {
      const fxX: number[] = [];
      const fxY: number[] = [];
      for (let x = -3; x <= 3; x += 0.02) {
        fxX.push(x);
        fxY.push(Math.exp(x));
      }

      const invX: number[] = [];
      const invY: number[] = [];
      for (let x = 0.05; x <= Math.exp(3); x += 0.02) {
        invX.push(x);
        invY.push(Math.log(x));
      }

      const diagX: number[] = [];
      const diagY: number[] = [];
      for (let t = -3; t <= 5; t += 0.05) {
        diagX.push(t);
        diagY.push(t);
      }

      return {
        title: 'f(x)=e^x et f^{-1}(x)=ln(x)',
        fx: { x: fxX, y: fxY, name: 'e^x' },
        inv: { x: invX, y: invY, name: 'ln(x)' },
        diag: { x: diagX, y: diagY }
      };
    }

    const fxX: number[] = [];
    const fxY: number[] = [];
    for (let x = -3; x <= 3; x += 0.02) {
      fxX.push(x);
      fxY.push(x * x * x);
    }

    const invX: number[] = [];
    const invY: number[] = [];
    for (let x = -27; x <= 27; x += 0.05) {
      invX.push(x);
      invY.push(cbrt(x));
    }

    const diagX: number[] = [];
    const diagY: number[] = [];
    for (let t = -6; t <= 6; t += 0.05) {
      diagX.push(t);
      diagY.push(t);
    }

    return {
      title: 'f(x)=x^3 et f^{-1}(x)=\\sqrt[3]{x}',
      fx: { x: fxX, y: fxY, name: 'x^3' },
      inv: { x: invX, y: invY, name: '∛x' },
      diag: { x: diagX, y: diagY }
    };
  }, [pair]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <h3 className="text-2xl font-bold">Symétrie par rapport à y = x</h3>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-700">Exemple :</label>
          <select
            value={pair}
            onChange={(e) => setPair(e.target.value as PairId)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="exp_ln">e^x et ln(x)</option>
            <option value="cube_cbrt">x^3 et ∛x</option>
          </select>
        </div>
      </div>

      <div className="h-96">
        <Plot
          data={[
            {
              x: plot.fx.x,
              y: plot.fx.y,
              type: 'scatter',
              mode: 'lines',
              name: plot.fx.name,
              line: { color: '#3b82f6', width: 3 }
            },
            {
              x: plot.inv.x,
              y: plot.inv.y,
              type: 'scatter',
              mode: 'lines',
              name: plot.inv.name,
              line: { color: '#10b981', width: 3 }
            },
            {
              x: plot.diag.x,
              y: plot.diag.y,
              type: 'scatter',
              mode: 'lines',
              name: 'y=x',
              line: { color: '#6b7280', width: 2, dash: 'dash' }
            }
          ]}
          layout={{
            title: plot.title,
            xaxis: { title: 'x' },
            yaxis: { title: 'y' },
            height: 420
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      <p className="mt-3 text-sm text-gray-700">
        💡 Les courbes de f et f^{-1} se reflètent l’une l’autre autour de la droite y=x.
      </p>
    </div>
  );
}


