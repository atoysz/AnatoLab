import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { ACTIVE_CLIP_PLANES, EMPTY_CLIP_PLANES } from './clippingPlane';

/**
 * Anatomically proportioned translucent full-body phantom silhouette.
 * Supports 0%-100% virtual dissection opacity and real-time MRI/CT clipping without intercepting clicks.
 */
export function BodyMannequin() {
  const showMannequin = useAnatoLabStore((s) => s.showMannequin);
  const mannequinOpacity = useAnatoLabStore((s) => s.mannequinOpacity);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const fadeOthersMode = useAnatoLabStore((s) => s.fadeOthersMode);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const theme = useAnatoLabStore((s) => s.theme);

  const torsoGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -0.14),
      new THREE.Vector2(0.11, -0.12),
      new THREE.Vector2(0.155, -0.05),
      new THREE.Vector2(0.15, 0.03),
      new THREE.Vector2(0.132, 0.14),
      new THREE.Vector2(0.152, 0.27),
      new THREE.Vector2(0.172, 0.42),
      new THREE.Vector2(0.16, 0.51),
      new THREE.Vector2(0.075, 0.55),
      new THREE.Vector2(0.055, 0.57),
    ];
    const geo = new THREE.LatheGeometry(pts, 36);
    geo.scale(1.06, 1, 0.68);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const headGeo = useMemo(() => {
    // Calibrated directly to Z-Anatomy skeletal cranium apex (world y ≈ 0.833) with subtle scalp contour
    const pts = [
      new THREE.Vector2(0.048, 0.56),
      new THREE.Vector2(0.052, 0.605),
      new THREE.Vector2(0.070, 0.645),
      new THREE.Vector2(0.088, 0.705),
      new THREE.Vector2(0.090, 0.762),
      new THREE.Vector2(0.075, 0.812),
      new THREE.Vector2(0.040, 0.840),
      new THREE.Vector2(0.001, 0.848),
    ];
    const geo = new THREE.LatheGeometry(pts, 32);
    geo.scale(0.92, 1, 1.06);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      torsoGeo.dispose();
      headGeo.dispose();
    };
  }, [torsoGeo, headGeo]);

  if (!showMannequin || mannequinOpacity <= 0.01) return null;

  const baseMax = isolatedId || fadeOthersMode
    ? 0.055
    : xrayMode
      ? 0.08
      : theme === 'dark'
        ? 0.15
        : 0.18;

  const baseOpacity = baseMax * mannequinOpacity;

  const shellColor = theme === 'dark' ? '#7BB0FF' : '#8BA4CC';
  const emissiveColor = theme === 'dark' ? '#1E3A6D' : '#CBD8EE';

  const isSlicing = slicerMode !== 'off';

  const materialProps = {
    color: shellColor,
    emissive: emissiveColor,
    emissiveIntensity: theme === 'dark' ? 0.25 : 0.1,
    transparent: true,
    opacity: baseOpacity,
    roughness: 0.35,
    metalness: 0.05,
    depthWrite: false,
    clippingPlanes: isSlicing ? ACTIVE_CLIP_PLANES : EMPTY_CLIP_PLANES,
    side: (isSlicing ? THREE.DoubleSide : THREE.FrontSide) as THREE.Side,
  };

  const sides: (-1 | 1)[] = [-1, 1];

  return (
    <group name="body-mannequin" raycast={() => null}>
      <mesh geometry={headGeo} position={[0, 0, 0.005]} raycast={() => null}>
        <meshStandardMaterial {...materialProps} />
      </mesh>

      <mesh geometry={torsoGeo} raycast={() => null}>
        <meshStandardMaterial {...materialProps} />
      </mesh>

      {sides.map((side) => (
        <group key={side}>
          <mesh position={[side * 0.205, 0.485, 0]} scale={[1.05, 0.95, 0.92]} raycast={() => null}>
            <sphereGeometry args={[0.058, 20, 16]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>

          <mesh
            position={[side * 0.228, 0.345, -0.002]}
            rotation={[0, 0, side * 0.08]}
            raycast={() => null}
          >
            <capsuleGeometry args={[0.043, 0.21, 10, 18]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>

          <mesh
            position={[side * 0.253, 0.095, 0.014]}
            rotation={[-0.08, 0, side * 0.06]}
            raycast={() => null}
          >
            <capsuleGeometry args={[0.034, 0.21, 10, 18]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>

          <mesh
            position={[side * 0.268, -0.075, 0.028]}
            rotation={[0, 0, side * 0.06]}
            scale={[0.8, 1.35, 0.45]}
            raycast={() => null}
          >
            <sphereGeometry args={[0.038, 16, 14]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>

          <mesh
            position={[side * 0.102, -0.27, 0.004]}
            rotation={[0, 0, -side * 0.025]}
            raycast={() => null}
          >
            <capsuleGeometry args={[0.068, 0.29, 12, 20]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>

          <mesh position={[side * 0.095, -0.455, 0.01]} raycast={() => null}>
            <sphereGeometry args={[0.052, 16, 14]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>

          <mesh
            position={[side * 0.092, -0.64, -0.002]}
            rotation={[0.03, 0, 0]}
            raycast={() => null}
          >
            <capsuleGeometry args={[0.044, 0.29, 10, 18]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>

          <mesh
            position={[side * 0.092, -0.845, 0.042]}
            scale={[0.85, 0.5, 1.75]}
            raycast={() => null}
          >
            <sphereGeometry args={[0.045, 16, 12]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
