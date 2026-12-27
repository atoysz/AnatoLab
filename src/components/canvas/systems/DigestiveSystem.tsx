import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveStructure } from '../InteractiveStructure';
import {
  buildSculptedTubeGeometry,
  createParenchymaBumpTexture,
} from './organTextures';

interface DigestiveSystemProps {
  opacity: number;
}

/**
 * Sculpts a wedge-shaped anatomical Liver tucked directly under the right hemidiaphragm
 * (`x ∈ [-0.112, +0.044]`, `y ∈ [0.256, 0.356]`, `z ∈ [-0.014, +0.090]`) with convex
 * diaphragmatic dome, concave visceral surface, and falciform groove dividing Right & Left lobes.
 */
function createLiverGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 38, 28);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const ux = pos.getX(i);
    const uy = pos.getY(i);
    const uz = pos.getZ(i);

    // Horizontal width biased to anatomical right (-X)
    const x = ux * 0.078 - 0.034; // spans -0.112 .. +0.044
    const normRightToLeft = THREE.MathUtils.clamp((x + 0.112) / 0.156, 0, 1);

    // Dramatic triangular wedge taper from thick right lobe to thin left lobe
    const wedgeHeight = THREE.MathUtils.lerp(0.056, 0.018, Math.pow(normRightToLeft, 1.15));
    const wedgeDepth = THREE.MathUtils.lerp(0.054, 0.026, Math.pow(normRightToLeft, 1.1));

    let y = uy * wedgeHeight;
    let z = uz * wedgeDepth + 0.038;

    // Superior diaphragmatic dome arches higher under right hemidiaphragm
    const domeLift = (1 - normRightToLeft) * 0.024 * Math.max(0, uy);
    y += domeLift;

    // Concave visceral surface inferiorly (accommodates hepatic flexure, right kidney & stomach)
    if (uy < 0) {
      y *= 0.68;
      // Subtle cystic fossa hollow for gallbladder around x = -0.044, z = 0.068
      const dGb = ((x + 0.044) / 0.022) ** 2 + ((z - 0.064) / 0.022) ** 2;
      y += 0.008 * Math.exp(-dGb);
    }

    // Crisp anterior falciform ligament fissure crease at x ≈ -0.002
    if (z > 0.032) {
      const falcDist = Math.abs(x + 0.002);
      if (falcDist < 0.01) {
        z -= (0.01 - falcDist) * 0.45;
      }
    }

    // Smoothly elevate into right subphrenic dome (`y ≈ 0.312` center)
    y += 0.302 + normRightToLeft * 0.016;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts a pear-shaped Gallbladder via LatheGeometry (fundus -> body -> neck).
 */
function createGallbladderGeometry(): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector2(0.0005, -0.022), // rounded fundus tip
    new THREE.Vector2(0.0085, -0.019),
    new THREE.Vector2(0.0118, -0.011), // fullest fundus
    new THREE.Vector2(0.0112, 0.0),    // body
    new THREE.Vector2(0.0082, 0.011),  // infundibulum (Hartmann pouch)
    new THREE.Vector2(0.0044, 0.019),  // neck
    new THREE.Vector2(0.0022, 0.024),  // cystic duct junction
  ];
  const geo = new THREE.LatheGeometry(pts, 22);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts an anatomical coffee-bean / wedge-shaped Spleen tucked in posterior-lateral LUQ
 * against ribs 9–11 (`x = +0.096, y = 0.296, z = -0.014`) with notched anterior border.
 */
function createSpleenGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 26, 20);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * 0.017;
    let y = pos.getY(i) * 0.036;
    let z = pos.getZ(i) * 0.025;

    // Convex costal lateral surface (+X), concave visceral hilum medially (-X)
    if (x < 0) {
      x *= 0.62;
    } else {
      x *= 1.15;
    }

    // Subtle characteristic splenic notches along anterior superior border (z > 0)
    if (z > 0.012 && y > -0.01) {
      const notch = Math.sin(y * 240) * 0.0022;
      z -= Math.max(0, notch);
    }

    // Gently curved crescent along ribcage curvature
    x -= z * z * 7.5;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export function DigestiveSystem({ opacity }: DigestiveSystemProps) {
  const liverBump = useMemo(() => createParenchymaBumpTexture('liver'), []);
  const pancreasBump = useMemo(() => createParenchymaBumpTexture('pancreas'), []);
  const mucosaBump = useMemo(() => createParenchymaBumpTexture('mucosa'), []);

  // 1. Oesophagus (C6 cricopharyngeus -> posterior mediastinum -> T10 hiatus -> gastric cardia)
  const oesophagusGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.0, 0.590, 0.008],
          [-0.002, 0.540, 0.002],
          [-0.003, 0.485, -0.006],
          [0.002, 0.425, -0.013],
          [0.008, 0.375, -0.008],
          [0.015, 0.346, 0.005],
          [0.024, 0.328, 0.020],
        ],
        (t) => 0.0068 + 0.0008 * Math.sin(t * Math.PI * 3),
        36,
        14,
        true
      ),
    []
  );

  // 2. Liver (wedge-shaped Right & Left lobes)
  const liverGeo = useMemo(() => createLiverGeometry(), []);

  // 3. Gallbladder + Cystic Duct + Common Bile Duct
  const gallbladderGeo = useMemo(() => createGallbladderGeometry(), []);
  const biliaryTreeGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.044, 0.278, 0.056], // gallbladder neck / cystic duct
          [-0.032, 0.284, 0.044], // confluence with common hepatic duct
          [-0.026, 0.264, 0.036], // supraduodenal CBD in hepatoduodenal ligament
          [-0.023, 0.244, 0.030], // retroduodenal / intrapancreatic CBD
          [-0.025, 0.230, 0.028], // ampulla of Vater into medial D2
        ],
        (t) => THREE.MathUtils.lerp(0.0028, 0.0024, t),
        24,
        10,
        true
      ),
    []
  );
  const hepaticDuctGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.036, 0.304, 0.040],
          [-0.032, 0.284, 0.044],
        ],
        () => 0.0026,
        10,
        8,
        true
      ),
    []
  );

  // 4. Organic J-shaped Stomach (Cardia -> Fundus -> Body -> Pyloric Antrum -> Pylorus)
  const stomachGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [0.024, 0.328, 0.020], // cardia
          [0.052, 0.336, 0.018], // fundus dome
          [0.072, 0.312, 0.030], // upper greater curvature
          [0.068, 0.274, 0.052], // gastric body
          [0.046, 0.246, 0.068], // angular incisure / inferior curve
          [0.016, 0.244, 0.066], // pyloric antrum
          [-0.008, 0.254, 0.052], // pyloric sphincter
        ],
        (t, theta) => {
          // Bulbous fundus/body tapering smoothly into pyloric canal
          const base =
            t < 0.2
              ? THREE.MathUtils.lerp(0.012, 0.029, t / 0.2)
              : t < 0.65
                ? THREE.MathUtils.lerp(0.029, 0.024, (t - 0.2) / 0.45)
                : THREE.MathUtils.lerp(0.024, 0.0105, (t - 0.65) / 0.35);
          // Slight anteroposterior flattening like a real stomach
          return base * (1 - 0.14 * Math.cos(theta * 2));
        },
        44,
        18,
        true
      ),
    []
  );

  // 5. Retroperitoneal Pancreas (Head -> Neck -> Body -> Tail reaching splenic hilum)
  const pancreasGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.014, 0.224, 0.032], // head & uncinate process nestled in C-loop
          [-0.010, 0.236, 0.034], // upper head
          [0.008, 0.244, 0.036],  // neck anterior to portal confluence / L1
          [0.034, 0.256, 0.028],  // body crossing midline anterior to aorta
          [0.060, 0.270, 0.016],  // distal body
          [0.082, 0.286, -0.002], // tail reaching splenic hilum
        ],
        (t, theta) => {
          const base =
            t < 0.25
              ? THREE.MathUtils.lerp(0.0165, 0.0145, t / 0.25)
              : THREE.MathUtils.lerp(0.0135, 0.0072, (t - 0.25) / 0.75);
          // Subtle lobular acinar contour
          const lobule = 1 + 0.08 * Math.sin(t * Math.PI * 16) * Math.cos(theta * 3);
          return base * lobule * (1 - 0.16 * Math.abs(Math.sin(theta)));
        },
        40,
        16,
        true
      ),
    []
  );

  // C-loop of Duodenum (D1 -> D2 -> D3 -> D4 hugging the Pancreatic Head)
  const duodenumGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.008, 0.254, 0.052], // D1 superior bulb from pylorus
          [-0.028, 0.252, 0.038], // superior duodenal flexure
          [-0.032, 0.228, 0.030], // D2 descending (ampulla of Vater)
          [-0.026, 0.204, 0.032], // inferior duodenal flexure
          [-0.002, 0.202, 0.036], // D3 horizontal crossing IVC & aorta (L3)
          [0.020, 0.212, 0.036],  // D4 ascending
          [0.028, 0.230, 0.038],  // duodenojejunal flexure (Ligament of Treitz)
        ],
        () => 0.0112,
        36,
        14,
        true
      ),
    []
  );

  // 6. Spleen (LUQ)
  const spleenGeo = useMemo(() => createSpleenGeometry(), []);

  // 7. Densely Coiled Small Intestine (Jejunum upper-left -> Ileum lower-right -> Ileocaecal junction)
  const smallIntestineGeo = useMemo(() => {
    const pts: [number, number, number][] = [
      [0.028, 0.214, 0.044], // DJ flexure continuation (proximal jejunum)
      [0.056, 0.206, 0.062],
      [0.048, 0.194, 0.082],
      [0.006, 0.198, 0.086],
      [-0.044, 0.194, 0.078],
      [-0.062, 0.180, 0.064],
      [-0.036, 0.172, 0.086],
      [0.018, 0.176, 0.090],
      [0.060, 0.168, 0.076],
      [0.052, 0.152, 0.060],
      [0.004, 0.154, 0.088],
      [-0.048, 0.152, 0.084],
      [-0.062, 0.136, 0.066],
      [-0.022, 0.132, 0.088],
      [0.032, 0.134, 0.084],
      [0.058, 0.120, 0.066],
      [0.034, 0.104, 0.082],
      [-0.012, 0.102, 0.084],
      [-0.046, 0.094, 0.072],
      [-0.056, 0.106, 0.056],
      [-0.072, 0.112, 0.048], // terminal ileum entering caecum
    ];
    return buildSculptedTubeGeometry(
      pts,
      (t) => 0.0114 * (1 + 0.06 * Math.sin(t * Math.PI * 44)),
      128,
      12,
      true
    );
  }, []);

  // 8. Haustrated Large Intestine Frame (Caecum -> Ascending -> Transverse -> Descending -> Sigmoid -> Rectum)
  const largeIntestineGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.082, 0.098, 0.048], // Caecum (RIF)
          [-0.088, 0.128, 0.042], // Lower ascending colon
          [-0.088, 0.182, 0.036], // Upper ascending colon
          [-0.082, 0.228, 0.046], // Hepatic (right colic) flexure — lower due to liver
          [-0.046, 0.222, 0.078], // Right transverse colon
          [0.002, 0.212, 0.090],  // Mid-transverse colon festoon
          [0.052, 0.230, 0.074],  // Left transverse colon
          [0.086, 0.250, 0.038],  // Splenic (left colic) flexure — higher
          [0.088, 0.194, 0.032],  // Upper descending colon
          [0.084, 0.128, 0.036],  // Lower descending colon
          [0.068, 0.082, 0.048],  // Proximal sigmoid colon (LIF)
          [0.028, 0.062, 0.044],  // Sigmoid loop crest
          [0.004, 0.054, 0.014],  // Rectosigmoid junction (S3)
          [0.0, 0.018, 0.004],    // Upper rectum (anterior to sacrum)
          [0.0, -0.022, 0.006],   // Rectal ampulla
          [0.0, -0.052, -0.002],  // Anal canal junction
        ],
        (t, theta) => {
          // Smooth out haustra over the distal rectum (t > 0.84)
          const haustraWeight = THREE.MathUtils.clamp((0.86 - t) / 0.08, 0, 1);
          const sacculation =
            1 + haustraWeight * 0.17 * Math.sin(t * Math.PI * 58);
          // Subtle 3-lobed taeniae coli cross-section along colon
          const taeniae = 1 + haustraWeight * 0.07 * Math.cos(theta * 3);
          const baseRadius =
            t < 0.07
              ? 0.0205 // fuller caecum
              : t > 0.86
                ? THREE.MathUtils.lerp(0.0175, 0.012, (t - 0.86) / 0.14)
                : 0.0168;
          return baseRadius * sacculation * taeniae;
        },
        136,
        16,
        true
      ),
    []
  );

  // Vermiform Appendix suspended from posteromedial caecum (McBurney landmark)
  const appendixGeo = useMemo(
    () =>
      buildSculptedTubeGeometry(
        [
          [-0.076, 0.094, 0.044],
          [-0.068, 0.078, 0.048],
          [-0.058, 0.068, 0.044],
          [-0.048, 0.072, 0.040],
        ],
        (t) => THREE.MathUtils.lerp(0.0044, 0.0032, t),
        18,
        10,
        true
      ),
    []
  );

  useEffect(() => {
    return () => {
      liverBump?.dispose();
      pancreasBump?.dispose();
      mucosaBump?.dispose();
      oesophagusGeo.dispose();
      liverGeo.dispose();
      gallbladderGeo.dispose();
      biliaryTreeGeo.dispose();
      hepaticDuctGeo.dispose();
      stomachGeo.dispose();
      pancreasGeo.dispose();
      duodenumGeo.dispose();
      spleenGeo.dispose();
      smallIntestineGeo.dispose();
      largeIntestineGeo.dispose();
      appendixGeo.dispose();
    };
  }, [
    liverBump,
    pancreasBump,
    mucosaBump,
    oesophagusGeo,
    liverGeo,
    gallbladderGeo,
    biliaryTreeGeo,
    hepaticDuctGeo,
    stomachGeo,
    pancreasGeo,
    duodenumGeo,
    spleenGeo,
    smallIntestineGeo,
    largeIntestineGeo,
    appendixGeo,
  ]);

  return (
    <group name="system-digestive">
      {/* 1. Oesophagus */}
      <InteractiveStructure
        id="oesophagus"
        baseColor="#C87E73"
        systemOpacity={opacity}
        roughness={0.48}
        emissiveTint="#F59E0B"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh geometry={oesophagusGeo}>
            <meshStandardMaterial
              {...materialProps}
              bumpMap={mucosaBump}
              bumpScale={0.0014}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 2. Liver (Right & Left lobes tucked under right hemidiaphragm) */}
      <InteractiveStructure
        id="liver"
        baseColor="#8B3D2E"
        systemOpacity={opacity}
        roughness={0.34}
        emissiveTint="#D97706"
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={liverGeo}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={liverBump}
                bumpScale={0.0014}
              />
            </mesh>
            {/* Pale Falciform Ligament & Ligamentum Teres dividing Right & Left lobes */}
            <mesh position={[-0.002, 0.312, 0.068]} rotation={[0.14, 0, -0.05]}>
              <boxGeometry args={[0.0032, 0.054, 0.018]} />
              <meshStandardMaterial {...materialProps} color="#E6DDD3" roughness={0.55} />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 3. Gallbladder & Common Bile Duct */}
      <InteractiveStructure
        id="gallbladder-biliary"
        baseColor="#2F855A"
        systemOpacity={opacity}
        roughness={0.32}
        emissiveTint="#34D399"
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            {/* Pear-shaped Emerald Gallbladder tucked in inferior hepatic fossa */}
            <mesh
              geometry={gallbladderGeo}
              position={[-0.048, 0.264, 0.066]}
              rotation={[-0.58, 0.12, -0.34]}
            >
              <meshStandardMaterial {...materialProps} />
            </mesh>
            {/* Cystic Duct + Common Bile Duct */}
            <mesh geometry={biliaryTreeGeo}>
              <meshStandardMaterial {...materialProps} color="#3B9B6A" />
            </mesh>
            {/* Common Hepatic Duct */}
            <mesh geometry={hepaticDuctGeo}>
              <meshStandardMaterial {...materialProps} color="#3B9B6A" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 4. Stomach (J-shaped Fundus, Body & Pylorus) */}
      <InteractiveStructure
        id="stomach"
        baseColor="#CF816A"
        systemOpacity={opacity}
        roughness={0.42}
        emissiveTint="#F59E0B"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh geometry={stomachGeo}>
            <meshStandardMaterial
              {...materialProps}
              bumpMap={mucosaBump}
              bumpScale={0.0018}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 5. Pancreas & C-Loop of Duodenum */}
      <InteractiveStructure
        id="pancreas-duodenum"
        baseColor="#E3B568"
        systemOpacity={opacity}
        roughness={0.56}
        emissiveTint="#FBBF24"
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            {/* Lobulated Retroperitoneal Pancreas */}
            <mesh geometry={pancreasGeo}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={pancreasBump}
                bumpScale={0.0032}
              />
            </mesh>
            {/* C-Loop of Duodenum framing pancreatic head */}
            <mesh geometry={duodenumGeo}>
              <meshStandardMaterial
                {...materialProps}
                color="#D69478"
                roughness={0.46}
                bumpMap={mucosaBump}
                bumpScale={0.0015}
              />
            </mesh>
          </group>
        )}
      </InteractiveStructure>

      {/* 6. Spleen (Posterior-lateral LUQ against ribs 9–11) */}
      <InteractiveStructure
        id="spleen"
        baseColor="#6E2C44"
        systemOpacity={opacity}
        roughness={0.36}
        emissiveTint="#F472B6"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh
            geometry={spleenGeo}
            position={[0.096, 0.296, -0.014]}
            rotation={[0.38, -0.26, -0.32]}
          >
            <meshStandardMaterial
              {...materialProps}
              bumpMap={liverBump}
              bumpScale={0.0014}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 7. Small Intestine (Coiled Jejunum & Ileum) */}
      <InteractiveStructure
        id="small-intestine"
        baseColor="#DCA089"
        systemOpacity={opacity}
        roughness={0.46}
        emissiveTint="#F59E0B"
        doubleSided
      >
        {({ materialProps }) => (
          <mesh geometry={smallIntestineGeo}>
            <meshStandardMaterial
              {...materialProps}
              bumpMap={mucosaBump}
              bumpScale={0.0018}
            />
          </mesh>
        )}
      </InteractiveStructure>

      {/* 8. Large Intestine (Caecum + Appendix, Colon & Rectum) */}
      <InteractiveStructure
        id="large-intestine"
        baseColor="#BA7D67"
        systemOpacity={opacity}
        roughness={0.48}
        emissiveTint="#F59E0B"
        doubleSided
      >
        {({ materialProps }) => (
          <group>
            <mesh geometry={largeIntestineGeo}>
              <meshStandardMaterial
                {...materialProps}
                bumpMap={mucosaBump}
                bumpScale={0.002}
              />
            </mesh>
            {/* Vermiform Appendix (RIF) */}
            <mesh geometry={appendixGeo}>
              <meshStandardMaterial {...materialProps} color="#C98A75" />
            </mesh>
          </group>
        )}
      </InteractiveStructure>
    </group>
  );
}
