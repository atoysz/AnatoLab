import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure, buildTubeGeometry } from '../InteractiveStructure';

interface DigestiveSystemProps {
  opacity: number;
}

function createLiverGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.068, 28, 22);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Wedge broader on anatomical right (-X), tapering toward left lobe (+X)
    x *= 1.48;
    z *= 0.88;
    const taper = THREE.MathUtils.clamp(1 - (x + 0.05) * 3.8, 0.28, 1.15);
    y *= 0.78 * taper;

    // Slightly concave visceral inferior surface
    if (y < 0) {
      y *= 0.72;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function DigestiveSystem({ opacity }: DigestiveSystemProps) {
  const liverGeo = useMemo(() => createLiverGeometry(), []);

  // J-shaped stomach tube (cardia -> fundus -> body -> pylorus)
  const stomachGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [0.015, 0.22, -0.004],
          [0.062, 0.21, 0.006],
          [0.072, 0.165, 0.025],
          [0.048, 0.132, 0.036],
          [0.008, 0.142, 0.025],
        ],
        0.025,
        28,
        14
      ),
    []
  );

  // Large intestine frame (cecum -> ascending -> transverse -> descending -> sigmoid -> rectum)
  const colonGeo = useMemo(
    () =>
      buildTubeGeometry(
        [
          [-0.088, 0.005, 0.028],
          [-0.095, 0.065, 0.018],
          [-0.088, 0.118, 0.024],
          [0.0, 0.112, 0.048],
          [0.088, 0.126, 0.02],
          [0.092, 0.055, 0.012],
          [0.074, -0.01, 0.014],
          [0.022, -0.042, 0.002],
          [0.0, -0.082, -0.018],
        ],
        0.0185,
        56,
        12
      ),
    []
  );

  // Coiled small intestine loops inside the colonic frame
  const smallBowelGeo = useMemo(() => {
    const pts: [number, number, number][] = [];
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      const y = 0.088 - r * 0.026;
      const dir = r % 2 === 0 ? 1 : -1;
      pts.push([dir * -0.055, y, 0.036 + (r % 2) * 0.008]);
      pts.push([0, y - 0.005, 0.048]);
      pts.push([dir * 0.055, y - 0.01, 0.036 + ((r + 1) % 2) * 0.008]);
    }
    return buildTubeGeometry(pts, 0.012, 64, 10);
  }, []);

  useEffect(() => {
    return () => {
      liverGeo.dispose();
      stomachGeo.dispose();
      colonGeo.dispose();
      smallBowelGeo.dispose();
    };
  }, [liverGeo, stomachGeo, colonGeo, smallBowelGeo]);

  return (
    <group name="system-digestive">
      {/* Liver (RUQ & Epigastrium) + Gallbladder */}
      <InteractiveStructure
        id="liver"
        baseColor="#8E4332"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#D97706"
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={liverGeo} position={[-0.042, 0.192, 0.028]} rotation={[0.06, 0.1, -0.14]}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Gallbladder peeking inferiorly */}
            <mesh position={[-0.048, 0.148, 0.056]} rotation={[0.45, 0, -0.3]}>
              <capsuleGeometry args={[0.009, 0.018, 8, 12]} />
              <meshStandardMaterial {...materialProps} color="#4F7F4E" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Stomach (LUQ J-shaped foregut organ) */}
      <InteractiveStructure
        id="stomach"
        baseColor="#D1886B"
        systemOpacity={opacity}
        roughness={0.44}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={stomachGeo}>
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Gastric fundus dome */}
            <mesh position={[0.065, 0.205, 0.008]}>
              <sphereGeometry args={[0.028, 18, 14]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* Small & Large Intestines */}
      <InteractiveStructure
        id="intestines"
        baseColor="#C88D74"
        systemOpacity={opacity}
        roughness={0.48}
        emissiveTint="#F59E0B"
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={colonGeo}>
              <meshStandardMaterial {...materialProps} color="#B87A62" />
            </mesh>
            <mesh geometry={smallBowelGeo}>
              <meshStandardMaterial {...materialProps} color="#D8A089" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
