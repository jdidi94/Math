import { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';
import { MathDisplay } from '../MathDisplay';

function f(x: number) {
  return x * x;
}

export function AccroissementsFinisDemo() {
  const [a, setA] = useState(-1);
  const [b, setB] = useState(2);

  const safe = useMemo(() => {
    const aa = Math.min(a, b - 0.2);
    const bb = Math.max(b, a + 0.2);
    return { a: aa, b: bb };
  }, [a, b]);

  const plot = useMemo(() => {
    const xs: number[] = [];
    const ys: number[] = [];
    for (let x = -3; x <= 3; x += 0.02) {
      xs.push(x);
      ys.push(f(x));
    }

    const fa = f(safe.a);
    const fb = f(safe.b);
    const slopeSecant = (fb - fa) / (safe.b - safe.a);

    // Pour f(x)=x^2, le théorème des accroissements finis donne un c = (a+b)/2
    const c = (safe.a + safe.b) / 2;
    const fc = f(c);
    const slopeTangent = 2 * c; // f'(x)=2x

    const secantX = [safe.a, safe.b];
    const secantY = [fa, fb];

    // Tangente en c sur un petit intervalle
    const tx1 = c - 1.2;
    const tx2 = c + 1.2;
    const ty1 = fc + slopeTangent * (tx1 - c);
    const ty2 = fc + slopeTangent * (tx2 - c);

    return { xs, ys, fa, fb, slopeSecant, c, fc, slopeTangent, secantX, secantY, tx: [tx1, tx2], ty: [ty1, ty2] };
  }, [safe.a, safe.b]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-2xl font-bold">TAF : sécante et tangente</h3>
      <p className="text-sm text-gray-700">
        Sur <MathDisplay expression="[a,b]" />, il existe <MathDisplay expression="c \in (a,b)" /> tel que{" "}
        <MathDisplay expression="f'(c)=\frac{f(b)-f(a)}{b-a}" />.
        Ici on prend <MathDisplay expression="f(x)=x^2" />.
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">a : {safe.a.toFixed(2)}</label>
          <input
            type="range"
            min="-3"
            max="2.8"
            step="0.05"
            value={a}
            onChange={(e) => setA(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">b : {safe.b.toFixed(2)}</label>
          <input
            type="range"
            min="-2.8"
            max="3"
            step="0.05"
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="h-96">
        <Plot
          data={[
            { x: plot.xs, y: plot.ys, type: 'scatter', mode: 'lines', name: 'f(x)=x²', line: { color: '#3b82f6', width: 3 } },
            { x: plot.secantX, y: plot.secantY, type: 'scatter', mode: 'lines+markers', name: 'Sécante', line: { color: '#f59e0b', width: 3 } },
            { x: plot.tx, y: plot.ty, type: 'scatter', mode: 'lines', name: 'Tangente en c', line: { color: '#10b981', width: 3, dash: 'dash' } },
            { x: [safe.a, safe.b, plot.c], y: [plot.fa, plot.fb, plot.fc], type: 'scatter', mode: 'markers', name: 'Points', marker: { size: 10, color: '#111827' } }
          ]}
          layout={{
            title: 'Théorème des accroissements finis (exemple)',
            xaxis: { title: 'x', range: [-3, 3] },
            yaxis: { title: 'y', range: [-1, 9] },
            height: 420
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      <div className="p-3 bg-blue-50 rounded text-sm text-gray-700">
        <p>
          Pente sécante = {(plot.slopeSecant).toFixed(4)} · c = {plot.c.toFixed(4)} · f'(c) = {(plot.slopeTangent).toFixed(4)}
        </p>
      </div>
    </div>
  );
}


