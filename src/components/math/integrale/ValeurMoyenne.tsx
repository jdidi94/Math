import { useState, useMemo } from 'react';
import Plot from 'react-plotly.js';
import { MathDisplay } from '../MathDisplay';
import { evaluate } from 'mathjs';

export function ValeurMoyenne() {
  const [func, setFunc] = useState('x^2');
  const [a, setA] = useState(0);
  const [b, setB] = useState(2);

  const { integral, meanValue, x, y, areaX, areaY, meanLine } = useMemo(() => {
    try {
      const scope = {};
      const compiledFunc = evaluate(`f(x) = ${func}`, scope);
      const step = (b - a) / 200;
      const xVals = Array.from({ length: 201 }, (_, i) => a + i * step);
      const yVals = xVals.map(x => compiledFunc(x));

      // Numerical integration (trapezoidal rule)
      let integralValue = 0;
      for (let i = 0; i < 200; i++) {
        integralValue += (yVals[i] + yVals[i+1]) / 2 * step;
      }
      
      const mean = b - a === 0 ? 0 : integralValue / (b - a);

      const areaXVals = [a, ...xVals.filter(x => x > a && x < b), b];
      const areaYVals = [0, ...areaXVals.slice(1, -1).map(x => compiledFunc(x)), 0];
      
      return {
        integral: integralValue,
        meanValue: mean,
        x: xVals,
        y: yVals,
        areaX: areaXVals,
        areaY: areaYVals,
        meanLine: { x: [a, b], y: [mean, mean] },
      };
    } catch (error) {
      console.error(error);
      return { integral: 0, meanValue: 0, x: [], y: [], areaX: [], areaY: [], meanLine: { x: [], y: [] } };
    }
  }, [func, a, b]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-xl font-bold mb-2">Valeur Moyenne d'une Fonction</h3>
      <p className="text-gray-700">
        La valeur moyenne d'une fonction <MathDisplay expression="f" /> sur un intervalle <MathDisplay expression="[a, b]" /> est la hauteur d'un rectangle qui aurait la même aire que l'aire sous la courbe de <MathDisplay expression="f" /> sur cet intervalle.
      </p>
      <div className="p-4 bg-gray-100 rounded-lg">
        <MathDisplay expression="\mu = \frac{1}{b-a} \int_a^b f(x) \,dx" block />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div>
          <div className="mb-2">
            <label htmlFor="func-input-mean" className="block text-sm font-medium text-gray-700">
              Fonction f(x) =
            </label>
            <input
              id="func-input-mean"
              type="text"
              value={func}
              onChange={(e) => setFunc(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
            />
          </div>
          <div className="flex gap-4">
            <div className="mb-2">
              <label htmlFor="a-input-mean" className="block text-sm font-medium text-gray-700">a =</label>
              <input
                id="a-input-mean"
                type="number"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
              />
            </div>
            <div className="mb-2">
              <label htmlFor="b-input-mean" className="block text-sm font-medium text-gray-700">b =</label>
              <input
                id="b-input-mean"
                type="number"
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
              />
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg text-sm">
            <p>Aire sous la courbe (<MathDisplay expression="\int_a^b f(x)dx" />) ≈ {integral.toFixed(3)}</p>
            <p>Valeur moyenne (<MathDisplay expression="\mu" />) ≈ {meanValue.toFixed(3)}</p>
            <p>Aire du rectangle (<MathDisplay expression="\mu \cdot (b-a)" />) ≈ {(meanValue * (b - a)).toFixed(3)}</p>
          </div>
        </div>
        <div>
          <Plot
            data={[
              { x, y, type: 'scatter', mode: 'lines', name: 'f(x)', line: { color: 'royalblue' } },
              { x: areaX, y: areaY, type: 'scatter', fill: 'tozeroy', name: 'Aire sous f(x)', fillcolor: 'rgba(70, 130, 180, 0.3)', line: { color: 'transparent' } },
              { ...meanLine, type: 'scatter', mode: 'lines', name: 'Valeur moyenne (μ)', line: { color: 'red', dash: 'dash' } },
              { x: [a, b, b, a, a], y: [0, 0, meanValue, meanValue, 0], type: 'scatter', fill: 'toself', name: 'Aire du rectangle moyen', fillcolor: 'rgba(255, 0, 0, 0.2)', line: { color: 'transparent' } },
            ]}
            layout={{
              title: 'Visualisation de la Valeur Moyenne',
              xaxis: { title: 'x' },
              yaxis: { title: 'f(x)', autorange: true, rangemode: 'tozero' },
              showlegend: false,
              margin: { t: 40, b: 40, l: 40, r: 20 },
              height: 300
            }}
            config={{ responsive: true }}
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}
