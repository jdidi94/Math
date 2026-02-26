import { useMemo, useState } from 'react';
import { MathDisplay } from '../MathDisplay';
import { Vector3DViewer } from './Vector3DViewer';

function cross(u: { x: number; y: number; z: number }, v: { x: number; y: number; z: number }) {
  return {
    x: u.y * v.z - u.z * v.y,
    y: u.z * v.x - u.x * v.z,
    z: u.x * v.y - u.y * v.x
  };
}

function norm(x: number, y: number, z: number) {
  return Math.sqrt(x * x + y * y + z * z);
}

export function CrossProductVisualizer() {
  const [u, setU] = useState({ x: 2, y: 1, z: 0 });
  const [v, setV] = useState({ x: 1, y: 2, z: 1 });

  const calc = useMemo(() => {
    const w = cross(u, v);
    const area = norm(w.x, w.y, w.z);
    return { w, area };
  }, [u, v]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-2xl font-bold">Visualisation du produit vectoriel</h3>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-800">Vecteur u</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k}>
              <label className="block text-sm text-gray-700 mb-1">
                u_{k} : {(u as any)[k].toFixed(2)}
              </label>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.05"
                value={(u as any)[k]}
                onChange={(e) => setU((prev) => ({ ...prev, [k]: parseFloat(e.target.value) }))}
                className="w-full"
              />
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-gray-800">Vecteur v</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k}>
              <label className="block text-sm text-gray-700 mb-1">
                v_{k} : {(v as any)[k].toFixed(2)}
              </label>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.05"
                value={(v as any)[k]}
                onChange={(e) => setV((prev) => ({ ...prev, [k]: parseFloat(e.target.value) }))}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>

      <Vector3DViewer
        vectors={[
          { ...u, color: '#3b82f6', label: 'u' },
          { ...v, color: '#10b981', label: 'v' },
          { ...calc.w, color: '#ef4444', label: 'u×v' }
        ]}
      />

      <div className="p-4 bg-green-50 rounded">
        <p className="text-sm text-gray-700 mb-2">
          <strong>Calcul</strong> : u×v = ({calc.w.x.toFixed(3)}, {calc.w.y.toFixed(3)}, {calc.w.z.toFixed(3)})
        </p>
        <p className="text-sm text-gray-700">
          <strong>Aire du parallélogramme</strong> : ‖u×v‖ = {calc.area.toFixed(4)}
        </p>
        <p className="text-xs text-gray-600 mt-2">
          Rappel : <MathDisplay expression="\text{Aire} = \|\vec{u} \times \vec{v}\|" />
        </p>
      </div>
    </div>
  );
}


