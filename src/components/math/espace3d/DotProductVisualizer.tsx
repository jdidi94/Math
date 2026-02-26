import { useMemo, useState } from 'react';
import { MathDisplay } from '../MathDisplay';
import { Vector3DViewer } from './Vector3DViewer';

function norm(x: number, y: number, z: number) {
  return Math.sqrt(x * x + y * y + z * z);
}

export function DotProductVisualizer() {
  const [u, setU] = useState({ x: 2, y: 1, z: 0 });
  const [v, setV] = useState({ x: 1, y: 2, z: 1 });

  const calc = useMemo(() => {
    const dot = u.x * v.x + u.y * v.y + u.z * v.z;
    const nu = norm(u.x, u.y, u.z);
    const nv = norm(v.x, v.y, v.z);
    const cos = nu > 0 && nv > 0 ? dot / (nu * nv) : 0;
    const clamped = Math.max(-1, Math.min(1, cos));
    const theta = Math.acos(clamped);
    return { dot, nu, nv, cos: clamped, theta };
  }, [u, v]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-2xl font-bold">Visualisation du produit scalaire</h3>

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
          { ...v, color: '#10b981', label: 'v' }
        ]}
      />

      <div className="p-4 bg-blue-50 rounded">
        <p className="text-sm text-gray-700 mb-2">
          <strong>Calcul</strong> : u·v = {calc.dot.toFixed(4)} · ‖u‖={calc.nu.toFixed(4)} · ‖v‖={calc.nv.toFixed(4)}
        </p>
        <p className="text-sm text-gray-700">
          <strong>Angle</strong> : cos(θ) = {calc.cos.toFixed(4)} ⇒ θ ≈ {(calc.theta * 180 / Math.PI).toFixed(1)}°
        </p>
        <p className="text-xs text-gray-600 mt-2">
          Rappel : <MathDisplay expression="\vec{u} \cdot \vec{v} = \|u\| \, \|v\| \cos(\theta)" />
        </p>
      </div>
    </div>
  );
}


