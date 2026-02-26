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
function dot(u: { x: number; y: number; z: number }, v: { x: number; y: number; z: number }) {
  return u.x * v.x + u.y * v.y + u.z * v.z;
}
function norm(x: number, y: number, z: number) {
  return Math.sqrt(x * x + y * y + z * z);
}

export function AreaVolumeVisualizer() {
  const [u, setU] = useState({ x: 2, y: 0.5, z: 0 });
  const [v, setV] = useState({ x: 0.5, y: 2, z: 0 });
  const [w, setW] = useState({ x: 0.2, y: 0.4, z: 2 });

  const calc = useMemo(() => {
    const uxv = cross(u, v);
    const areaParallelogram = norm(uxv.x, uxv.y, uxv.z);
    const volumeParallelepiped = Math.abs(dot(uxv, w));
    const areaTriangle = areaParallelogram / 2;
    const volumeTetrahedron = volumeParallelepiped / 6;
    return { uxv, areaParallelogram, areaTriangle, volumeParallelepiped, volumeTetrahedron };
  }, [u, v, w]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-2xl font-bold">Aires et volumes via produits vectoriels</h3>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">u</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k} className="mb-2">
              <label className="block text-sm text-gray-700 mb-1">
                {k} : {(u as any)[k].toFixed(2)}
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
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">v</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k} className="mb-2">
              <label className="block text-sm text-gray-700 mb-1">
                {k} : {(v as any)[k].toFixed(2)}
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
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">w</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k} className="mb-2">
              <label className="block text-sm text-gray-700 mb-1">
                {k} : {(w as any)[k].toFixed(2)}
              </label>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.05"
                value={(w as any)[k]}
                onChange={(e) => setW((prev) => ({ ...prev, [k]: parseFloat(e.target.value) }))}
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
          { ...w, color: '#f59e0b', label: 'w' },
          { ...calc.uxv, color: '#ef4444', label: 'u×v' }
        ]}
      />

      <div className="p-4 bg-blue-50 rounded space-y-2">
        <p className="text-sm text-gray-700">
          <strong>Aire parallélogramme</strong> = <MathDisplay expression="\| u \times v \|" /> = {calc.areaParallelogram.toFixed(4)}
        </p>
        <p className="text-sm text-gray-700">
          <strong>Aire triangle</strong> = {calc.areaTriangle.toFixed(4)}
        </p>
        <p className="text-sm text-gray-700">
          <strong>Volume parallélépipède</strong> = <MathDisplay expression="| (u \times v) \cdot w |" /> = {calc.volumeParallelepiped.toFixed(4)}
        </p>
        <p className="text-sm text-gray-700">
          <strong>Volume tétraèdre</strong> = {calc.volumeTetrahedron.toFixed(4)}
        </p>
      </div>
    </div>
  );
}


