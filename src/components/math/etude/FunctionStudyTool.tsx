import { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';
import { MathDisplay } from '../MathDisplay';

type FunctionId = 'x' | 'x2' | 'x3' | 'abs' | 'inv' | 'exp' | 'ln' | 'sin' | 'cos';

const functionDefs: Record<
  FunctionId,
  {
    label: string;
    latex: string;
    domainHint: string;
    f: (x: number) => number;
    safeDomain: (min: number, max: number) => { min: number; max: number };
  }
> = {
  x: {
    label: 'f(x)=x',
    latex: 'f(x)=x',
    domainHint: 'Domaine: ℝ',
    f: (x) => x,
    safeDomain: (min, max) => ({ min, max })
  },
  x2: {
    label: 'f(x)=x^2',
    latex: 'f(x)=x^2',
    domainHint: 'Domaine: ℝ',
    f: (x) => x * x,
    safeDomain: (min, max) => ({ min, max })
  },
  x3: {
    label: 'f(x)=x^3',
    latex: 'f(x)=x^3',
    domainHint: 'Domaine: ℝ',
    f: (x) => x * x * x,
    safeDomain: (min, max) => ({ min, max })
  },
  abs: {
    label: 'f(x)=|x|',
    latex: 'f(x)=|x|',
    domainHint: 'Domaine: ℝ (non dérivable en 0)',
    f: (x) => Math.abs(x),
    safeDomain: (min, max) => ({ min, max })
  },
  inv: {
    label: 'f(x)=1/x',
    latex: 'f(x)=\\frac{1}{x}',
    domainHint: 'Domaine: ℝ\\{0}',
    f: (x) => 1 / x,
    safeDomain: (min, max) => {
      // éviter un intervalle trop centré sur 0
      if (min < 0 && max > 0 && max - min < 2) return { min: -2, max: 2 };
      return { min, max };
    }
  },
  exp: {
    label: 'f(x)=e^x',
    latex: 'f(x)=e^x',
    domainHint: 'Domaine: ℝ',
    f: (x) => Math.exp(x),
    safeDomain: (min, max) => ({ min, max })
  },
  ln: {
    label: 'f(x)=ln(x)',
    latex: 'f(x)=\\ln(x)',
    domainHint: 'Domaine: ]0,+∞[',
    f: (x) => Math.log(x),
    safeDomain: (min, max) => {
      const safeMin = Math.max(0.05, min);
      const safeMax = Math.max(safeMin + 0.1, max);
      return { min: safeMin, max: safeMax };
    }
  },
  sin: {
    label: 'f(x)=sin(x)',
    latex: 'f(x)=\\sin(x)',
    domainHint: 'Domaine: ℝ',
    f: (x) => Math.sin(x),
    safeDomain: (min, max) => ({ min, max })
  },
  cos: {
    label: 'f(x)=cos(x)',
    latex: 'f(x)=\\cos(x)',
    domainHint: 'Domaine: ℝ',
    f: (x) => Math.cos(x),
    safeDomain: (min, max) => ({ min, max })
  }
};

function derivativeApprox(f: (x: number) => number, x: number) {
  const h = 1e-3;
  return (f(x + h) - f(x - h)) / (2 * h);
}

export function FunctionStudyTool() {
  const [fn, setFn] = useState<FunctionId>('x2');
  const [min, setMin] = useState(-3);
  const [max, setMax] = useState(3);
  const [x0, setX0] = useState(1);

  const def = functionDefs[fn];
  const domain = def.safeDomain(min, max);

  const plot = useMemo(() => {
    const xs: number[] = [];
    const ys: number[] = [];
    const step = (domain.max - domain.min) / 400;

    for (let x = domain.min; x <= domain.max; x += step) {
      const y = def.f(x);
      if (Number.isFinite(y)) {
        xs.push(x);
        ys.push(y);
      }
    }

    const safeX0 = Math.min(domain.max, Math.max(domain.min, x0));
    const y0 = def.f(safeX0);
    const d0 = derivativeApprox(def.f, safeX0);

    return { xs, ys, safeX0, y0, d0 };
  }, [def, domain.max, domain.min, x0]);

  const monotone =
    plot.d0 > 0.05 ? 'croissante (localement)' : plot.d0 < -0.05 ? 'décroissante (localement)' : 'presque horizontale';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
        <div>
          <h3 className="text-2xl font-bold">Outil d’étude</h3>
          <p className="text-sm text-gray-600">{def.domainHint}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
          <label className="text-sm text-gray-700">Fonction :</label>
          <select
            value={fn}
            onChange={(e) => setFn(e.target.value as FunctionId)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            {Object.entries(functionDefs).map(([id, d]) => (
              <option key={id} value={id}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-700">
          Expression : <MathDisplay expression={def.latex} />
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">x min : {domain.min.toFixed(2)}</label>
          <input
            type="range"
            min="-10"
            max="10"
            step="0.1"
            value={min}
            onChange={(e) => setMin(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">x max : {domain.max.toFixed(2)}</label>
          <input
            type="range"
            min="-10"
            max="10"
            step="0.1"
            value={max}
            onChange={(e) => setMax(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Point d’étude x₀ : {plot.safeX0.toFixed(2)}</label>
          <input
            type="range"
            min={domain.min}
            max={domain.max}
            step="0.05"
            value={plot.safeX0}
            onChange={(e) => setX0(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="h-96">
        <Plot
          data={[
            { x: plot.xs, y: plot.ys, type: 'scatter', mode: 'lines', name: 'f(x)', line: { color: '#3b82f6', width: 3 } },
            {
              x: [plot.safeX0],
              y: [plot.y0],
              type: 'scatter',
              mode: 'markers',
              name: 'x₀',
              marker: { color: '#ef4444', size: 10 }
            }
          ]}
          layout={{
            title: 'Graphe de la fonction',
            xaxis: { title: 'x' },
            yaxis: { title: 'f(x)' },
            height: 420
          }}
          config={{ displayModeBar: false }}
        />
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          <strong>Valeur</strong> : f(x₀) = {Number.isFinite(plot.y0) ? plot.y0.toFixed(4) : 'non définie'} ·{' '}
          <strong>Dérivée (approx.)</strong> : f'(x₀) ≈ {Number.isFinite(plot.d0) ? plot.d0.toFixed(4) : '—'} ·{' '}
          <strong>Sens</strong> : {monotone}
        </p>
      </div>
    </div>
  );
}


