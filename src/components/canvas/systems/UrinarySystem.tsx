import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure, buildTubeGeometry } from '../InteractiveStructure';

interface UrinarySystemProps {
  opacity: number;
}

function createKidneyGeometry(isLeft: boolean): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.026, 20, 16);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    y *= 1.55;
    x *= 0.85;
    z *= 0.68;

    // Indented medial renal hilum
    const medial = isLeft ? x < 0 : x > 0;
    if (medial && Math.abs(y) < 0.022) {
      x *= 0.52;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function UrinarySystem({ opacity }: UrinarySystemProps) {
  const rightKidneyGeo = useMemo(() => createKidneyGeometry(false), []);
  const leftKidneyGeo = useMemo(() => createKidneyGeometry(true), []);

  const rightUreterGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [-0.048, 0.102, -0.042],
          [-0.044, 0.035, -0.032],
          [-0.034, -0.025, -0.008],
          [-0.016, -0.068, 0.026],
        ],
        0.0034,
        24,
        8
      ),
    []
  );

  const leftUreterGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0.048, 0.118, -0.042],
          [0.044, 0.042, -0.032],
          [0.034, -0.024, -0.008],
          [0.016, -0.068, 0.026],
        ],
        0.0034,
        24,
        8
      ),
    []
  );

  useEffect(() => {
    return () => {
      rightKidneyGeo.dispose();
      leftKidneyGeo.dispose();
      rightUreterGeo.dispose();
      leftUreterGeo.dispose();
    };
  }, [rightKidneyGeo, leftKidneyGeo, rightUreterGeo, leftUreterGeo]);

  return (
    <group name="system-urinary">
      {/* Right Kidney (slightly lower due to liver) */}
      <InteractiveStructure
        id="right-kidney"
        baseColor="#8A4436"
        systemOpacity={opacity}
        roughness={0.42}
        emissiveTint="#FB923C"
      >
        {({ materialProps }) => (
          <group position={[-0.056, 0.105, -0.042]} rotation={[0.05, -0.18, 0.12]}>
            <mesh geometry={rightKidneyGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Adrenal gland cap */}
            <mesh position={[0.004, 0.04, 0.002]} scale={[0.9, 0.55, 0.7]}>
              <coneGeometry args={[0.014, 0.018, 8]} />
              <meshStandardMaterial {...materialProps} color="#DFB873" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Left Kidney (slightly higher) */}
      <InteractiveStructure
        id="left-kidney"
        baseColor="#8E4739"
        systemOpacity={opacity}
        roughness={0.42}
        emissiveTint="#FB923C"
      >
        {({ materialProps }) => (
          <group position={[0.056, 0.12, -0.042]} rotation={[0.05, 0.18, -0.12]}>
            <mesh geometry={leftKidneyGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Adrenal gland cap */}
            <mesh position={[-0.004, 0.04, 0.002]} scale={[0.9, 0.55, 0.7]}>
              <coneGeometry args={[0.014, 0.018, 8]} />
              <meshStandardMaterial {...materialProps} color="#DFB873" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Ureters & Pelvic Urinary Bladder */}
      <InteractiveStructure
        id="ureters-bladder"
        baseColor="#D2A77D"
        systemOpacity={opacity}
        roughness={0.45}
        emissiveTint="#FB923C"
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={rightUreterGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={leftUreterGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Urinary Bladder */}
            <mesh position={[0, -0.072, 0.034]} scale={[1.15, 0.92, 0.96]}>
              <sphereGeometry args={[0.028, 20, 16]} />
              <meshStandardMaterial {...materialProps} color="#C99272" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
