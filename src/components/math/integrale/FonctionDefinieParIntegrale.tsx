import { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';
import { MathDisplay } from '../MathDisplay';
import { evaluate } from 'mathjs';

export function FonctionDefinieParIntegrale() {
  const [funcStr, setFuncStr] = useState('t^2');
  const [x, setX] = useState(2);

  const { f, calc } = useMemo(() => {
    let f, primitive;
    try {
      const scope = {};
      f = evaluate(`f(t) = ${funcStr}`, scope);
      // This is a simple symbolic integration for polynomials, not a full CAS
      if (funcStr.match(/^t\^(\d+)$/)) {
        const n = parseInt(RegExp.$1);
        primitive = evaluate(`p(t) = t^${n+1}/${n+1}`, scope);
      } else if (funcStr === 't') {
        primitive = evaluate('p(t) = t^2/2', scope);
      } else {
        primitive = () => NaN; // Cannot symbolically integrate
      }
    } catch {
      f = () => NaN;
      primitive = () => NaN;
    }

    const calc = () => {
      const n = 200;
      const a = 0;
      const b = x;
      const h = (b - a) / n;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const t = a + (i + 0.5) * h;
        sum += f(t);
      }
      const approx = sum * h;
      const exact = primitive(x) - primitive(0);

      const xs: number[] = [];
      const ys: number[] = [];
      const areaX: number[] = [];
      const areaY: number[] = [];
      for (let t = 0; t <= Math.max(0.01, x); t += Math.max(0.01, x) / 200) {
        xs.push(t);
        ys.push(f(t));
        if (t >= a && t <= b) {
            areaX.push(t);
            areaY.push(f(t));
        }
      }

      return { approx, exact, xs, ys, areaX, areaY };
    };

    return { f, calc: calc() };
  }, [x, funcStr]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-xl font-bold">Le lien entre Intégrale et Primitive</h3>
      <p className="text-gray-700">
        On peut définir une nouvelle fonction <MathDisplay expression="F" /> comme l'aire sous la courbe d'une autre fonction <MathDisplay expression="f" />.
        Cette fonction <MathDisplay expression="F" /> est en fait <strong>LA</strong> primitive de <MathDisplay expression="f" /> qui s'annule en <MathDisplay expression="a" />.
      </p>
      <MathDisplay expression="F(x) = \int_a^x f(t) \,dt" block />
      
      <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
        <h4 className="font-semibold text-lg mb-2">Théorème Fondamental (Partie 1)</h4>
        <p>La dérivée de cette fonction <MathDisplay expression="F(x)" /> est simplement <MathDisplay expression="f(x)" />.</p>
        <MathDisplay expression="\frac{d}{dx} \left( \int_a^x f(t) \,dt \right) = f(x)" block/>
        <p className="mt-2 text-sm">Cela montre que l'intégration et la dérivation sont des opérations inverses.</p>
      </div>

       <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
        <h4 className="font-semibold text-lg mb-2">Cas Général (Composition)</h4>
        <p>Si la borne supérieure est une fonction <MathDisplay expression="g(x)" />, on utilise la règle de la chaîne :</p>
        <MathDisplay expression="\frac{d}{dx} \left( \int_a^{g(x)} f(t) \,dt \right) = f(g(x)) \cdot g'(x)" block/>
      </div>

      <h4 className="text-lg font-bold pt-4">Visualisation</h4>
      <p>Voyons comment l'aire <MathDisplay expression="F(x)" /> évolue quand <MathDisplay expression="x" /> change. Pour <MathDisplay expression={`f(t) = ${funcStr}`} />, on a <MathDisplay expression={`F(x) = \\int_0^x ${funcStr} \\,dt`} />.</p>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div>
           <div className="mb-2">
            <label htmlFor="func-input-integral" className="block text-sm font-medium text-gray-700">
              Fonction f(t) =
            </label>
            <input
              id="func-input-integral"
              type="text"
              value={funcStr}
              onChange={(e) => setFuncStr(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Faire varier x : {x.toFixed(2)}</label>
            <input type="range" min="0" max="5" step="0.05" value={x} onChange={(e) => setX(parseFloat(e.target.value))} className="w-full" />
          </div>
          <div className="p-3 bg-gray-100 rounded text-sm text-gray-800 mt-4">
            <p>
              Valeur de l'aire : <MathDisplay expression={`F(${x.toFixed(2)}) \\approx ${calc.approx.toFixed(3)}`} />
            </p>
            {!isNaN(calc.exact) && <p>
              Valeur exacte : <MathDisplay expression={`\\frac{${x.toFixed(2)}^3}{3} = ${calc.exact.toFixed(3)}`} />
            </p>}
             <p className="mt-2">
              Dérivée : <MathDisplay expression={`F'(${x.toFixed(2)}) = f(${x.toFixed(2)}) = ${f(x).toFixed(3)}`} />
            </p>
          </div>
        </div>
        <div className="h-96">
          <Plot
            data={[
              { x: calc.xs, y: calc.ys, type: 'scatter', mode: 'lines', name: 'f(t)', line: { color: 'royalblue' } },
              {
                x: [0, ...calc.areaX, x],
                y: [0, ...calc.areaY, 0],
                type: 'scatter',
                mode: 'lines',
                fill: 'tozeroy',
                name: 'Aire F(x)',
                line: { color: 'transparent' },
                fillcolor: 'rgba(70, 130, 180, 0.3)'
              },
              {
                x: [x],
                y: [f(x)],
                type: 'scatter',
                mode: 'markers',
                name: "f(x)",
                marker: { color: 'red', size: 10 }
              }
            ]}
            layout={{ 
                title: `Aire = F(x) = ∫₀ˣ f(t)dt`,
                xaxis: { title: 't', range: [0, 5.2] }, 
                yaxis: { title: 'y', range: [0, evaluate(funcStr, {t: 5.2}) + 1] }, 
                height: 380,
                margin: { t: 40, b: 40, l: 50, r: 20 },
                showlegend: false,
             }}
            config={{ responsive: true, displayModeBar: false }}
          />
        </div>
      </div>
    </div>
  );
}

