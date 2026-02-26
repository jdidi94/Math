import { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';
import { MathDisplay } from '../MathDisplay';

function f(x: number) {
  // Exemple: y = x^2
  return x * x;
}

function exactVolume(a: number, b: number) {
  // V = π ∫_a^b (f(x))^2 dx = π ∫ x^4 dx = π (b^5-a^5)/5
  return Math.PI * ((Math.pow(b, 5) - Math.pow(a, 5)) / 5);
}

export function VolumeDeRotation() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(2);

  const safe = useMemo(() => {
    const aa = Math.min(a, b - 0.1);
    const bb = Math.max(b, a + 0.1);
    return { a: aa, b: bb };
  }, [a, b]);

  const calc = useMemo(() => {
    const xs: number[] = [];
    const ys: number[] = [];
    for (let x = -1; x <= 3; x += 0.02) {
      xs.push(x);
      ys.push(f(x));
    }

    // approx integral for x^4
    const n = 500;
    const h = (safe.b - safe.a) / n;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const x = safe.a + (i + 0.5) * h;
      sum += Math.pow(f(x), 2);
    }
    const approx = Math.PI * sum * h;
    const exact = exactVolume(safe.a, safe.b);
    return { xs, ys, approx, exact };
  }, [safe.a, safe.b]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-2xl font-bold">Calcul de volume (rotation)</h3>
      <p className="text-gray-700">
        Exemple : rotation de <MathDisplay expression="y=x^2" /> autour de l’axe des x entre <MathDisplay expression="a" /> et <MathDisplay expression="b" />.
      </p>
      <MathDisplay expression="V = \pi \int_a^b (f(x))^2\,dx" block />

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">a : {safe.a.toFixed(2)}</label>
          <input type="range" min="-1" max="2.9" step="0.05" value={a} onChange={(e) => setA(parseFloat(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">b : {safe.b.toFixed(2)}</label>
          <input type="range" min="-0.9" max="3" step="0.05" value={b} onChange={(e) => setB(parseFloat(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="h-96">
        <Plot
          data={[
            { x: calc.xs, y: calc.ys, type: 'scatter', mode: 'lines', name: 'y=x²', line: { color: '#3b82f6', width: 3 } }
          ]}
          layout={{ title: 'Courbe (coupe 2D)', xaxis: { title: 'x' }, yaxis: { title: 'y' }, height: 420 }}
          config={{ displayModeBar: false }}
        />
      </div>

      <div className="p-3 bg-blue-50 rounded text-sm text-gray-700">
        <p>
          Volume approx ≈ {calc.approx.toFixed(5)} · Volume exact = {calc.exact.toFixed(5)} · Erreur = {Math.abs(calc.approx - calc.exact).toFixed(5)}
        </p>
      </div>
    </div>
  );
}


