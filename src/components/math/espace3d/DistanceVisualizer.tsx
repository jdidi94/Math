import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import { useMemo, useState } from 'react';
import { MathDisplay } from '../MathDisplay';

export function DistanceVisualizer() {
  const [point, setPoint] = useState({ x: 0.8, y: -0.4, z: 1.6 });

  // distance point-plan z=0 : |z|
  const distance = Math.abs(point.z);
  const segment = useMemo(() => [[point.x, point.y, 0], [point.x, point.y, point.z]] as [number, number, number][], [point]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-2xl font-bold">Distance d’un point à un plan</h3>
      <p className="text-sm text-gray-700">
        Ici on prend le plan <MathDisplay expression="z=0" /> (pour illustrer). La distance vaut <MathDisplay expression="|z_P|" />.
      </p>

      <div className="grid md:grid-cols-3 gap-4">
        {(['x', 'y', 'z'] as const).map((k) => (
          <div key={k}>
            <label className="block text-sm text-gray-700 mb-1">
              {k} : {(point as any)[k].toFixed(2)}
            </label>
            <input
              type="range"
              min={k === 'z' ? -2 : -2}
              max={k === 'z' ? 2 : 2}
              step="0.05"
              value={(point as any)[k]}
              onChange={(e) => setPoint((prev) => ({ ...prev, [k]: parseFloat(e.target.value) }))}
              className="w-full"
            />
          </div>
        ))}
      </div>

      <div className="p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-700">
          Distance(P, plan) = {distance.toFixed(4)}
        </p>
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

          {/* segment distance */}
          <Line points={segment} color="#ef4444" lineWidth={3} />

          {/* point */}
          <mesh position={[point.x, point.y, point.z]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial color="#111827" />
          </mesh>

          <OrbitControls />
        </Canvas>
      </div>
    </div>
  );
}


