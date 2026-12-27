import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure, buildTubeGeometry } from '../InteractiveStructure';

interface RespiratorySystemProps {
  opacity: number;
}

function createLungGeometry(isLeft: boolean): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.068, 28, 22);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Tall tapered apex, broader concave diaphragmatic base
    y *= 1.65;
    z *= 1.1;
    x *= isLeft ? 0.78 : 0.86;

    // Narrow smoothly toward apex
    if (y > 0) {
      const taper = 1 - Math.pow(y / 0.12, 1.4) * 0.45;
      x *= Math.max(0.32, taper);
      z *= Math.max(0.45, taper);
    }

    // Concave diaphragmatic base
    if (y < -0.065) {
      const r2 = x * x + z * z;
      y += Math.max(0, 0.025 - r2 * 4.5);
    }

    // Flatten medial mediastinal surface
    const medialSide = isLeft ? x < 0 : x > 0;
    if (medialSide) {
      x *= 0.42;
      // Distinct cardiac notch on left lung anterior-inferior medial border
      if (isLeft && y < 0.01 && y > -0.09 && z > -0.01) {
        x += 0.018;
      }
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function RespiratorySystem({ opacity }: RespiratorySystemProps) {
  const rightLungGeo = useMemo(() => createLungGeometry(false), []);
  const leftLungGeo = useMemo(() => createLungGeometry(true), []);

  // Right (shorter/steeper) and Left (longer/more horizontal) primary bronchi
  const rightBronchusGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0, 0.42, -0.004],
          [-0.028, 0.398, -0.005],
          [-0.056, 0.378, -0.004],
        ],
        0.0082,
        14,
        10
      ),
    []
  );

  const leftBronchusGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0, 0.42, -0.004],
          [0.036, 0.402, -0.006],
          [0.068, 0.386, -0.004],
        ],
        0.0074,
        14,
        10
      ),
    []
  );

  const trachealRings = useMemo(() => {
    const rings: number[] = [];
    for (let i = 0; i < 11; i++) {
      rings.push(0.555 - i * 0.012);
    }
    return rings;
  }, []);

  useEffect(() => {
    return () => {
      rightLungGeo.dispose();
      leftLungGeo.dispose();
      rightBronchusGeo.dispose();
      leftBronchusGeo.dispose();
    };
  }, [rightLungGeo, leftLungGeo, rightBronchusGeo, leftBronchusGeo]);

  return (
    <group name="system-respiratory">
      {/* Trachea & Primary Bronchi */}
      <InteractiveStructure
        id="trachea-bronchi"
        baseColor="#D8C7B8"
        systemOpacity={opacity}
        roughness={0.44}
        emissiveTint="#F472B6"
      >
        {({ materialProps }) => (
          <group>
            {/* Larynx / Thyroid cartilage */}
            <mesh position={[0, 0.575, 0.002]} scale={[1.15, 0.95, 1.0]}>
              <cylinderGeometry args={[0.014, 0.012, 0.028, 16]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Tracheal tube */}
            <mesh position={[0, 0.49, -0.002]}>
              <cylinderGeometry args={[0.011, 0.0115, 0.145, 16]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Hyaline C-shaped cartilage rings */}
            {trachealRings.map((y, idx) => (
              <mesh key={idx} position={[0, y, -0.002]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.0122, 0.0022, 8, 18]} />
                <meshStandardMaterial {...materialProps} color="#EDE4DA" />
              </mesh>
            ))}
            {/* Carina & Primary Bronchi */}
            <mesh geometry={rightBronchusGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh geometry={leftBronchusGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Right Lung (3 lobes — anatomical right = -X) */}
      <InteractiveStructure
        id="right-lung"
        baseColor="#E598A8"
        systemOpacity={opacity}
        roughness={0.54}
        emissiveTint="#F472B6"
      >
        {({ materialProps }) => (
          <group position={[-0.078, 0.372, -0.002]}>
            <mesh geometry={rightLungGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Left Lung (2 lobes + cardiac notch — anatomical left = +X) */}
      <InteractiveStructure
        id="left-lung"
        baseColor="#E091A2"
        systemOpacity={opacity}
        roughness={0.54}
        emissiveTint="#F472B6"
      >
        {({ materialProps }) => (
          <group position={[0.08, 0.372, -0.002]}>
            <mesh geometry={leftLungGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Thoracic Diaphragm (Right dome slightly higher than left) */}
      <InteractiveStructure
        id="diaphragm"
        baseColor="#C97378"
        systemOpacity={opacity}
        roughness={0.56}
        emissiveTint="#F472B6"
      >
        {({ materialProps }) => (
          <group>
            {/* Right dome */}
            <mesh position={[-0.052, 0.242, 0.0]} scale={[1.1, 0.55, 0.92]}>
              <sphereGeometry args={[0.072, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
              <meshStandardMaterial {...materialProps} side={THREE.DoubleSide} />
            </mesh>
            {/* Left dome (slightly lower) */}
            <mesh position={[0.052, 0.232, 0.0]} scale={[1.08, 0.52, 0.92]}>
              <sphereGeometry args={[0.07, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
              <meshStandardMaterial {...materialProps} side={THREE.DoubleSide} />
            </mesh>
            {/* Central tendon bridge */}
            <mesh position={[0, 0.248, 0.004]} scale={[1.2, 0.22, 0.9]}>
              <sphereGeometry args={[0.044, 18, 12]} />
              <meshStandardMaterial {...materialProps} color="#DFC4C0" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
