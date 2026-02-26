import { Canvas } from '@react-three/fiber';
import { OrbitControls, Circle, Text } from '@react-three/drei';
import { useMemo, useState } from 'react';
import * as THREE from 'three';

// Fonction pour calculer la distance entre deux points 3D
function dist(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2);
}

const PlaneVisual = ({ normal, d }: { normal: THREE.Vector3, d: number }) => {
  const quaternion = useMemo(() => {
    const defaultNormal = new THREE.Vector3(0, 0, 1);
    const n = normal.lengthSq() > 0 ? normal : defaultNormal;
    return new THREE.Quaternion().setFromUnitVectors(defaultNormal, n);
  }, [normal]);
  
  const position = useMemo(() => {
      const n = normal.lengthSq() > 0 ? normal : new THREE.Vector3(0, 0, 1);
      return new THREE.Vector3().copy(n).multiplyScalar(-d);
  }, [normal, d]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <planeGeometry args={[5, 5]} />
      <meshStandardMaterial color="#94a3b8" transparent opacity={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
};


export function SphereViewer() {
  // État pour la sphère
  const [center, setCenter] = useState({ x: 0, y: 0, z: 0 });
  const [radius, setRadius] = useState(1.5);
  
  // État pour le point P
  const [point, setPoint] = useState({ x: 1, y: 0.6, z: 0.8 });

  // État pour le plan d'intersection
  const [planeNormal, setPlaneNormal] = useState({ x: 0.3, y: 0.8, z: 0.2 });
  const [planeD, setPlaneD] = useState(0);

  const normalizedPlaneNormal = useMemo(() => {
      const n = new THREE.Vector3(planeNormal.x, planeNormal.y, planeNormal.z);
      if (n.lengthSq() === 0) return new THREE.Vector3(0, 0, 1);
      return n.normalize();
  }, [planeNormal]);


  // Calcul de la position du point P par rapport à la sphère
  const distPointCenter = useMemo(() => dist(center, point), [center, point]);
  const pointStatus = distPointCenter < radius - 1e-6 ? 'à l’intérieur' : distPointCenter > radius + 1e-6 ? 'à l’extérieur' : 'sur la sphère';

  // Calcul de l'intersection entre la sphère et le plan
  const intersection = useMemo(() => {
    const C = new THREE.Vector3(center.x, center.y, center.z);
    const n = normalizedPlaneNormal;
    
    const distCenterToPlane = n.dot(C) + planeD;
    
    if (Math.abs(distCenterToPlane) > radius) {
      return { status: "Pas d'intersection", center: null, radius: null };
    }
    
    const intersectionCenter = new THREE.Vector3().copy(C).addScaledVector(n, -distCenterToPlane);

    if (Math.abs(distCenterToPlane) > radius - 1e-6) {
       return { status: 'Point tangent', center: intersectionCenter, radius: 0 };
    }
    
    const intersectionRadius = Math.sqrt(radius * radius - distCenterToPlane * distCenterToPlane);

    return { status: 'Cercle', center: intersectionCenter, radius: intersectionRadius };

  }, [center, radius, normalizedPlaneNormal, planeD]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
      <h3 className="text-2xl font-bold text-pink-700">Exploration de la Sphère</h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Contrôles de la Sphère */}
        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Sphère</h4>
          <label>Rayon: {radius.toFixed(2)}</label>
          <input type="range" min="0.5" max="3" step="0.05" value={radius} onChange={(e) => setRadius(parseFloat(e.target.value))} className="w-full"/>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k}><label>Centre C.{k}: {center[k].toFixed(2)}</label><input type="range" min="-1" max="1" step="0.05" value={center[k]} onChange={(e) => setCenter((p) => ({ ...p, [k]: parseFloat(e.target.value) }))} className="w-full"/></div>
          ))}
        </div>

        {/* Contrôles du Plan */}
        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Plan (n.p + d = 0)</h4>
          <label>d: {planeD.toFixed(2)}</label>
          <input type="range" min="-2" max="2" step="0.05" value={planeD} onChange={(e) => setPlaneD(parseFloat(e.target.value))} className="w-full"/>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k}><label>n.{k}: {planeNormal[k].toFixed(2)}</label><input type="range" min="-1" max="1" step="0.05" value={planeNormal[k]} onChange={(e) => setPlaneNormal((p) => ({ ...p, [k]: parseFloat(e.target.value) }))} className="w-full"/></div>
          ))}
        </div>

        {/* Contrôles du Point */}
        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Point P</h4>
          {(['x', 'y', 'z'] as const).map((k) => (
            <div key={k}><label>P.{k}: {point[k].toFixed(2)}</label><input type="range" min="-3" max="3" step="0.05" value={point[k]} onChange={(e) => setPoint((p) => ({ ...p, [k]: parseFloat(e.target.value) }))} className="w-full"/></div>
          ))}
        </div>
        
        {/* Informations */}
        <div className="p-4 border rounded-lg bg-gray-50">
           <h4 className="font-semibold text-gray-800 mb-2">Informations</h4>
           <p className="text-sm">Position du point P: <strong className={pointStatus === 'à l’extérieur' ? 'text-red-500' : 'text-green-500'}>{pointStatus}</strong></p>
           <p className="text-sm">Distance C-P: {distPointCenter.toFixed(2)}</p>
           <hr className="my-2"/>
           <p className="font-semibold">Intersection Sphère-Plan:</p>
           <p className={`text-sm font-bold ${intersection.status === "Cercle" ? 'text-blue-600' : 'text-gray-600'}`}>{intersection.status}</p>
           {intersection.status === 'Cercle' && <p className="text-sm">Rayon: {intersection.radius?.toFixed(2)}</p>}
        </div>
      </div>

      <div className="w-full h-96 rounded-lg overflow-hidden border-2 border-gray-300">
        <Canvas camera={{ position: [3, 4, 5], fov: 50 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} />

          {/* Sphère */}
          <mesh position={[center.x, center.y, center.z]}>
            <sphereGeometry args={[radius, 64, 64]} />
            <meshStandardMaterial color="#3b82f6" transparent opacity={0.3} roughness={0.1} metalness={0.1} />
          </mesh>
          <mesh position={[center.x, center.y, center.z]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="black" />
          </mesh>
           <Text position={[center.x, center.y + 0.15, center.z]} fontSize={0.15} color="black">C</Text>
          
          {/* Point P */}
          <mesh position={[point.x, point.y, point.z]}>
            <sphereGeometry args={[0.06, 32, 32]} />
            <meshStandardMaterial color={pointStatus === 'à l’extérieur' ? '#ef4444' : pointStatus === 'sur la sphère' ? '#f59e0b' : '#10b981'} />
          </mesh>
          <Text position={[point.x, point.y + 0.15, point.z]} fontSize={0.15} color="black">P</Text>

          {/* Plan */}
          <PlaneVisual normal={normalizedPlaneNormal} d={planeD} />
           
          {/* Cercle d'intersection */}
          {intersection.center && intersection.radius !== null && intersection.radius > 0 && (
            <group position={[intersection.center.x, intersection.center.y, intersection.center.z]}
                   quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normalizedPlaneNormal)}>
              <Circle args={[intersection.radius, 64]}>
                <meshBasicMaterial color="#e11d48" side={THREE.DoubleSide} wireframe={true} />
              </Circle>
            </group>
          )}

           {/* Point d'intersection */}
          {intersection.center && (
              <mesh position={[intersection.center.x, intersection.center.y, intersection.center.z]}>
                  <sphereGeometry args={[0.04, 16, 16]} />
                  <meshStandardMaterial color="#e11d48" />
              </mesh>
          )}

          <OrbitControls />
          <axesHelper args={[3]} />
          <gridHelper args={[10, 10]} />
        </Canvas>
      </div>
    </div>
  );
}

