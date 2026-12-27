import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const cameraGoal = useAnatoLabStore((s) => s.cameraGoal);
  const clearCameraGoal = useAnatoLabStore((s) => s.clearCameraGoal);

  // Refs mutated inside useFrame — never call React setState inside useFrame
  const isAnimatingRef = useRef(false);
  const goalPosRef = useRef(new THREE.Vector3());
  const goalTargetRef = useRef(new THREE.Vector3());

  useEffect(() => {
    if (!cameraGoal) {
      isAnimatingRef.current = false;
      return;
    }
    goalPosRef.current.set(...cameraGoal.position);
    goalTargetRef.current.set(...cameraGoal.target);
    isAnimatingRef.current = true;
  }, [cameraGoal]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (isAnimatingRef.current) {
      const alpha = 1 - Math.exp(-Math.min(delta, 0.1) * 6.5);
      camera.position.lerp(goalPosRef.current, alpha);
      controls.target.lerp(goalTargetRef.current, alpha);

      const posDist = camera.position.distanceTo(goalPosRef.current);
      const tgtDist = controls.target.distanceTo(goalTargetRef.current);

      if (posDist < 0.004 && tgtDist < 0.004) {
        camera.position.copy(goalPosRef.current);
        controls.target.copy(goalTargetRef.current);
        isAnimatingRef.current = false;
      }
    }

    controls.update();
  });

  const handleControlStart = () => {
    if (isAnimatingRef.current) {
      isAnimatingRef.current = false;
      clearCameraGoal();
    }
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.075}
      rotateSpeed={0.85}
      zoomSpeed={0.95}
      panSpeed={0.8}
      minDistance={0.28}
      maxDistance={4.2}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI - 0.12}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
      target={[0, 0.04, 0]}
      onStart={handleControlStart}
    />
  );
}
