import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import { useMemo, useState } from 'react';
import * as THREE from 'three';
import { MathDisplay } from '../MathDisplay';

export function LinePlaneViewer() {
  const [point, setPoint] = useState({ x: 0, y: 0.5, z: 1.5 });
  const [dir, setDir] = useState({ x: 0.6, y: 0.2, z: -0.8 });

  const linePts = useMemo(() => {
    const p0 = new THREE.Vector3(point.x, point.y, point.z);
    const d = new THREE.Vector3(dir.x, dir.y, dir.z).normalize();
    const a = p0.clone().addScaledVector(d, -4);
    const b = p0.clone().addScaledVector(d, 4);
    return [a, b].map((p) => [p.x, p.y, p.z]) as [number, number, number][];
  }, [point, dir]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-2xl font-bold">Droite et plan (visualisation)</h3>
      <p className="text-sm text-gray-700">
        Plan simple : <MathDisplay expression="z=0" /> (c’est un cas particulier de <MathDisplay expression="ax+by+cz+d=0" />).
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Point A de la droite</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k} className="mb-2">
              <label className="block text-sm text-gray-700 mb-1">
                {k} : {(point as any)[k].toFixed(2)}
              </label>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.05"
                value={(point as any)[k]}
                onChange={(e) => setPoint((prev) => ({ ...prev, [k]: parseFloat(e.target.value) }))}
                className="w-full"
              />
            </div>
          ))}
        </div>
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Vecteur directeur u</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k} className="mb-2">
              <label className="block text-sm text-gray-700 mb-1">
                {k} : {(dir as any)[k].toFixed(2)}
              </label>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.05"
                value={(dir as any)[k]}
                onChange={(e) => setDir((prev) => ({ ...prev, [k]: parseFloat(e.target.value) }))}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-80 rounded-lg overflow-hidden border border-gray-200">
        <Canvas camera={{ position: [4, 3, 4], fov: 50 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 5, 5]} intensity={0.7} />

          {/* Plan z=0 */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            <planeGeometry args={[6, 6]} />
            <meshStandardMaterial color="#93c5fd" transparent opacity={0.35} />
          </mesh>

          {/* Ligne */}
          <Line points={linePts} color="#ef4444" lineWidth={3} />

          {/* Point */}
          <mesh position={[point.x, point.y, point.z]}>
            <sphereGeometry args={[0.08, 24, 24]} />
            <meshStandardMaterial color="#111827" />
          </mesh>

          <OrbitControls />
        </Canvas>
      </div>
    </div>
  );
}


