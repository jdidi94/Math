import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';

export interface Vector3D {
  x: number;
  y: number;
  z: number;
  color?: string;
  label?: string;
}

function Arrow({ from, to, color = '#3b82f6' }: { from: THREE.Vector3; to: THREE.Vector3; color?: string }) {
  const dir = useMemo(() => to.clone().sub(from), [from, to]);
  const length = dir.length();
  const arrow = useMemo(() => {
    const d = dir.clone().normalize();
    return new THREE.ArrowHelper(d, from, length, color as unknown as number, 0.25, 0.15);
  }, [dir, from, length, color]);
  return <primitive object={arrow} />;
}

function Axes() {
  return (
    <>
      <Line points={[[-3, 0, 0], [3, 0, 0]]} color="#ef4444" lineWidth={2} />
      <Line points={[[0, -3, 0], [0, 3, 0]]} color="#10b981" lineWidth={2} />
      <Line points={[[0, 0, -3], [0, 0, 3]]} color="#3b82f6" lineWidth={2} />
    </>
  );
}

export function Vector3DViewer({ vectors }: { vectors: Vector3D[] }) {
  const parsed = useMemo(
    () =>
      vectors.map((v) => ({
        ...v,
        from: new THREE.Vector3(0, 0, 0),
        to: new THREE.Vector3(v.x, v.y, v.z),
        color: v.color || '#3b82f6'
      })),
    [vectors]
  );

  return (
    <div className="w-full h-80 rounded-lg overflow-hidden border border-gray-200">
      <Canvas camera={{ position: [4, 3, 4], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.7} />
        <Axes />
        {parsed.map((v, idx) => (
          <Arrow key={idx} from={v.from} to={v.to} color={v.color} />
        ))}
        <OrbitControls />
      </Canvas>
    </div>
  );
}


