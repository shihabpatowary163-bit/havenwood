import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { COLLECTIBLES } from '../data.js';

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function TreeField({ quality = 'medium' }) {
  const trunkRef = useRef();
  const crownRef = useRef();
  const count = quality === 'low' ? 58 : quality === 'high' ? 150 : 98;
  const trees = useMemo(() => {
    const random = seededRandom(19);
    const list = [];
    let attempts = 0;
    while (list.length < count && attempts < count * 8) {
      attempts++;
      const x = (random() - 0.5) * 94;
      const z = (random() - 0.5) * 94;
      // Keep the spawn clearing, lake, cabin and main path open.
      const spawnClear = Math.hypot(x, z - 5) < 11;
      const lakeClear = (x / 15) ** 2 + ((z + 24) / 12) ** 2 < 1.5;
      const cabinClear = Math.hypot(x - 8, z - 1) < 8;
      const hutClear = Math.hypot(x + 18, z - 8) < 5.5;
      const pathClear = Math.abs(x - (z * 0.12 + 1)) < 3.2 && z > -6 && z < 13;
      if (spawnClear || lakeClear || cabinClear || hutClear || pathClear) continue;
      list.push({ x, z, scale: 0.72 + random() * 0.72, turn: random() * Math.PI * 2 });
    }
    return list;
  }, [count]);

  useEffect(() => {
    if (!trunkRef.current || !crownRef.current) return;
    const dummy = new THREE.Object3D();
    trees.forEach((tree, index) => {
      dummy.position.set(tree.x, 1.05 * tree.scale, tree.z);
      dummy.rotation.set(0, tree.turn, 0);
      dummy.scale.set(tree.scale, tree.scale, tree.scale);
      dummy.updateMatrix();
      trunkRef.current.setMatrixAt(index, dummy.matrix);
      dummy.position.set(tree.x, 2.45 * tree.scale, tree.z);
      dummy.scale.set(tree.scale, tree.scale, tree.scale);
      dummy.updateMatrix();
      crownRef.current.setMatrixAt(index, dummy.matrix);
    });
    trunkRef.current.instanceMatrix.needsUpdate = true;
    crownRef.current.instanceMatrix.needsUpdate = true;
  }, [trees]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[null, null, trees.length]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.23, 2.2, 6]} />
        <meshStandardMaterial color="#70503a" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={crownRef} args={[null, null, trees.length]} castShadow>
        <coneGeometry args={[1.05, 3.2, 7]} />
        <meshStandardMaterial color="#315b45" roughness={0.92} />
      </instancedMesh>
    </group>
  );
}

function Ground() {
  const path = useMemo(() => {
    const points = [
      new THREE.Vector3(-1, 0.045, 13),
      new THREE.Vector3(0, 0.045, 8),
      new THREE.Vector3(1.5, 0.045, 3),
      new THREE.Vector3(4, 0.045, -1),
      new THREE.Vector3(7, 0.045, -2)
    ];
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 40, 1.45, 7, false);
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[112, 112, 1, 1]} />
        <meshStandardMaterial color="#536e50" roughness={1} />
      </mesh>
      <mesh geometry={path} receiveShadow>
        <meshStandardMaterial color="#b6a17d" roughness={1} />
      </mesh>
      <mesh position={[0, -0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[110, 110]} />
        <meshStandardMaterial color="#405c45" roughness={1} />
      </mesh>
    </group>
  );
}

function Mountains() {
  const peaks = [
    [-39, 6, -29, 13, 22, 12], [-27, 7, -39, 17, 27, 16], [-10, 5, -46, 14, 22, 14],
    [10, 6, -46, 18, 28, 16], [31, 5, -37, 16, 24, 15], [44, 4, -18, 13, 20, 12],
    [-43, 4, 18, 16, 24, 13], [40, 4, 23, 17, 25, 15]
  ];
  return <group>
    {peaks.map(([x, y, z, sx, sy, sz], i) => (
      <group key={i} position={[x, y, z]}>
        <mesh scale={[sx, sy, sz]} castShadow receiveShadow>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={i % 2 ? '#687f73' : '#748879'} roughness={1} flatShading />
        </mesh>
        <mesh position={[0, sy * 0.63, 0]} scale={[sx * 0.42, sy * 0.38, sz * 0.42]}>
          <coneGeometry args={[1, 1.8, 5]} />
          <meshStandardMaterial color="#d7ded2" roughness={1} flatShading />
        </mesh>
      </group>
    ))}
  </group>;
}

function Cabin() {
  return (
    <group position={[8, 0, 0]}>
      {/* porch and warm timber cabin */}
      <mesh position={[0, 0.18, 2.35]} receiveShadow castShadow>
        <boxGeometry args={[6.3, 0.35, 2.3]} />
        <meshStandardMaterial color="#8c674b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.2, 3.2, 4.5]} />
        <meshStandardMaterial color="#9b795b" roughness={0.95} />
      </mesh>
      <mesh position={[0, 3.42, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <boxGeometry args={[3.9, 0.28, 5.4]} />
        <meshStandardMaterial color="#493d36" roughness={0.9} />
      </mesh>
      <mesh position={[0, 3.42, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <boxGeometry args={[3.9, 0.28, 5.4]} />
        <meshStandardMaterial color="#59463a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.35, 2.28]} castShadow>
        <boxGeometry args={[1.1, 2.35, 0.12]} />
        <meshStandardMaterial color="#4b392e" roughness={0.8} />
      </mesh>
      <mesh position={[-1.6, 1.9, 2.29]}>
        <boxGeometry args={[1.1, 0.95, 0.1]} />
        <meshStandardMaterial color="#b6d1c3" emissive="#6caa9c" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[1.6, 1.9, 2.29]}>
        <boxGeometry args={[1.1, 0.95, 0.1]} />
        <meshStandardMaterial color="#b6d1c3" emissive="#6caa9c" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[-1.6, 1.9, 2.36]}>
        <boxGeometry args={[0.08, 1.05, 0.12]} />
        <meshStandardMaterial color="#614a38" />
      </mesh>
      <mesh position={[1.6, 1.9, 2.36]}>
        <boxGeometry args={[0.08, 1.05, 0.12]} />
        <meshStandardMaterial color="#614a38" />
      </mesh>
      {/* work table */}
      <group position={[0, 0, 4.05]}>
        <mesh position={[0, 0.92, 0]} castShadow>
          <boxGeometry args={[2.5, 0.16, 1.15]} />
          <meshStandardMaterial color="#6c4d37" roughness={0.85} />
        </mesh>
        {[-1, 1].map(x => [-0.4, 0.4].map(z => (
          <mesh key={`${x}-${z}`} position={[x * 0.92, 0.44, z]} castShadow>
            <boxGeometry args={[0.13, 0.9, 0.13]} />
            <meshStandardMaterial color="#59402e" />
          </mesh>
        )))}
        <mesh position={[0, 1.06, -0.12]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.9, 0.045, 0.65]} />
          <meshStandardMaterial color="#e9dfc9" />
        </mesh>
        <mesh position={[0.7, 1.2, -0.2]}>
          <boxGeometry args={[0.34, 0.28, 0.22]} />
          <meshStandardMaterial color="#c7a878" />
        </mesh>
        <mesh position={[0.7, 1.36, -0.2]}>
          <sphereGeometry args={[0.11, 8, 6]} />
          <meshStandardMaterial color="#83a77e" emissive="#83a77e" emissiveIntensity={0.25} />
        </mesh>
      </group>
      {/* chair */}
      <group position={[0, 0, 5.7]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.9, 0.15, 0.8]} />
          <meshStandardMaterial color="#76563e" />
        </mesh>
        <mesh position={[0, 1.05, -0.32]}>
          <boxGeometry args={[0.9, 1, 0.13]} />
          <meshStandardMaterial color="#76563e" />
        </mesh>
        {[-0.32, 0.32].map(x => [-0.25, 0.25].map(z => (
          <mesh key={`${x}-${z}`} position={[x, 0.27, z]}>
            <boxGeometry args={[0.09, 0.55, 0.09]} />
            <meshStandardMaterial color="#604630" />
          </mesh>
        )))}
      </group>
      <pointLight position={[0, 2.4, 2.5]} color="#ffd59c" intensity={0.6} distance={9} />
      <mesh position={[-2.55, 1.5, 2.2]}>
        <boxGeometry args={[0.16, 0.45, 0.16]} />
        <meshStandardMaterial color="#d6a65d" emissive="#ffb85c" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function LittleHut() {
  return <group position={[-18, 0, 8]} rotation={[0, 0.35, 0]}>
    <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.6, 2.1, 3.2]} />
      <meshStandardMaterial color="#88745a" roughness={1} />
    </mesh>
    <mesh position={[0, 2.3, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
      <boxGeometry args={[2.65, 0.22, 3.8]} />
      <meshStandardMaterial color="#4e4539" roughness={1} />
    </mesh>
    <mesh position={[0, 2.3, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
      <boxGeometry args={[2.65, 0.22, 3.8]} />
      <meshStandardMaterial color="#5c4b3c" roughness={1} />
    </mesh>
    <mesh position={[0, 0.88, 1.62]}>
      <boxGeometry args={[0.82, 1.65, 0.1]} />
      <meshStandardMaterial color="#4e3b2e" roughness={1} />
    </mesh>
    <mesh position={[-1.05, 1.3, 1.64]}>
      <boxGeometry args={[0.68, 0.62, 0.08]} />
      <meshStandardMaterial color="#b5cfc0" emissive="#79a999" emissiveIntensity={0.18} />
    </mesh>
    <mesh position={[1.05, 1.3, 1.64]}>
      <boxGeometry args={[0.68, 0.62, 0.08]} />
      <meshStandardMaterial color="#b5cfc0" emissive="#79a999" emissiveIntensity={0.18} />
    </mesh>
    <mesh position={[1.25, 2.6, -0.8]}>
      <cylinderGeometry args={[0.22, 0.22, 1.1, 6]} />
      <meshStandardMaterial color="#6b594a" />
    </mesh>
    <pointLight position={[0, 1.7, 2.1]} color="#ffd49d" intensity={0.28} distance={5} />
  </group>;
}

function Bridge() {
  return <group position={[0, 0.25, -13]} rotation={[0, 0, 0]}>
    <mesh position={[0, 0, 0]} castShadow>
      <boxGeometry args={[5.5, 0.25, 1.8]} />
      <meshStandardMaterial color="#8a6849" roughness={0.9} />
    </mesh>
    {Array.from({ length: 8 }).map((_, i) => (
      <mesh key={i} position={[-2.3 + i * 0.66, 0.17, 0]}>
        <boxGeometry args={[0.08, 0.08, 1.86]} />
        <meshStandardMaterial color="#c09b6f" />
      </mesh>
    ))}
    {[-2.35, 2.35].map(x => (
      <group key={x} position={[x, 0.8, 0]}>
        <mesh position={[0, 0, -0.7]}><boxGeometry args={[0.13, 1.2, 0.13]} /><meshStandardMaterial color="#674b36" /></mesh>
        <mesh position={[0, 0, 0.7]}><boxGeometry args={[0.13, 1.2, 0.13]} /><meshStandardMaterial color="#674b36" /></mesh>
        <mesh position={[0, 0.48, 0]}><boxGeometry args={[0.13, 0.13, 1.55]} /><meshStandardMaterial color="#674b36" /></mesh>
      </group>
    ))}
  </group>;
}

function Waterfall() {
  const sheet = useRef();
  const stream = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(6.2, 0.14, -29.2),
      new THREE.Vector3(5.1, 0.13, -27.6),
      new THREE.Vector3(3.2, 0.13, -25.9),
      new THREE.Vector3(1.1, 0.13, -24.7)
    ]);
    return new THREE.TubeGeometry(curve, 38, 0.82, 9, false);
  }, []);
  useFrame(({ clock }) => {
    if (sheet.current) sheet.current.material.opacity = 0.48 + Math.sin(clock.elapsedTime * 2.2) * 0.045;
  });
  return <group>
    <mesh ref={sheet} position={[6.1, 2.55, -30.15]}>
      <planeGeometry args={[3.1, 5.1, 1, 10]} />
      <meshStandardMaterial color="#9bcac4" emissive="#3b7772" emissiveIntensity={0.24} transparent opacity={0.5} side={THREE.DoubleSide} roughness={0.22} />
    </mesh>
    <mesh geometry={stream}>
      <meshStandardMaterial color="#4f918a" emissive="#245c58" emissiveIntensity={0.25} transparent opacity={0.78} roughness={0.24} />
    </mesh>
    <mesh position={[4.5, 0.48, -29.4]} rotation={[0.1, 0.4, 0.2]} scale={[1.8, 0.8, 1.1]} castShadow>
      <dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#66776a" roughness={1} flatShading />
    </mesh>
    <mesh position={[7.8, 0.38, -29.1]} rotation={[0.1, -0.3, 0]} scale={[1.5, 0.7, 1.2]} castShadow>
      <dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#718173" roughness={1} flatShading />
    </mesh>
    <pointLight position={[6.1, 1.7, -29.5]} color="#9bd6d0" intensity={0.75} distance={8} />
  </group>;
}

function LakesideBench() {
  return <group position={[-7.7, 0, -17.2]} rotation={[0, -0.55, 0]}>
    <mesh position={[0, 0.62, 0]} castShadow><boxGeometry args={[2.3, 0.16, 0.62]} /><meshStandardMaterial color="#866347" roughness={0.9} /></mesh>
    {[-0.48, 0.48].map(x => <mesh key={x} position={[x, 1.02, -0.22]} castShadow><boxGeometry args={[0.13, 0.82, 0.14]} /><meshStandardMaterial color="#76563e" /></mesh>)}
    {[-0.88, 0.88].map(x => [-0.2, 0.2].map(z => <mesh key={`${x}-${z}`} position={[x, 0.3, z]} castShadow><boxGeometry args={[0.13, 0.6, 0.13]} /><meshStandardMaterial color="#674b36" /></mesh>))}
    <mesh position={[0, 1.06, -0.23]} castShadow><boxGeometry args={[2.3, 0.14, 0.15]} /><meshStandardMaterial color="#987653" roughness={0.9} /></mesh>
  </group>;
}

function Lake() {
  const water = useRef();
  useFrame(({ clock }) => {
    if (water.current?.material?.uniforms?.uTime) water.current.material.uniforms.uTime.value = clock.elapsedTime;
  });
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; varying vec3 vWorld; uniform float uTime; void main(){ vUv=uv; vec3 p=position; p.z += sin(p.x*1.7+uTime*.65)*.035 + cos(p.y*2.1+uTime*.45)*.025; vec4 world=modelMatrix*vec4(p,1.0); vWorld=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }`,
    fragmentShader: `varying vec2 vUv; varying vec3 vWorld; uniform float uTime; void main(){ float ripple=sin(vUv.x*36.0+uTime*.8)*cos(vUv.y*28.0-uTime*.55); vec3 deep=vec3(.16,.36,.38); vec3 light=vec3(.48,.66,.60); vec3 col=mix(deep,light,.36+.11*ripple); float glint=smoothstep(.84,.98,sin(vUv.x*53.0+vUv.y*41.0+uTime*.5)); col += glint*.08; gl_FragColor=vec4(col,.91); }`,
    transparent: true,
    side: THREE.DoubleSide
  }), []);
  return <group position={[0, 0.12, -24]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[13, 9, 1]}>
      <circleGeometry args={[1, 64]} />
      <meshStandardMaterial color="#415e4c" roughness={1} />
    </mesh>
    <mesh ref={water} rotation={[-Math.PI / 2, 0, 0]} scale={[11.6, 7.8, 1]}>
      <circleGeometry args={[1, 96]} />
      <primitive object={material} attach="material" />
    </mesh>
    <mesh position={[-8, 0.2, -1]} rotation={[0.1, 0, -0.12]}>
      <boxGeometry args={[2.3, 0.25, 1.2]} />
      <meshStandardMaterial color="#6d7762" roughness={1} />
    </mesh>
  </group>;
}

function Flowers() {
  const flowers = useMemo(() => {
    const random = seededRandom(41);
    return Array.from({ length: 68 }, (_, i) => ({
      x: (random() - 0.5) * 36,
      z: (random() - 0.5) * 34 + 1,
      colour: ['#f2d59b', '#d8b9d9', '#e7e9c1', '#c5d9bc'][i % 4],
      scale: 0.55 + random() * 0.5
    })).filter(f => Math.hypot(f.x, f.z - 5) > 7 && Math.hypot(f.x - 8, f.z) > 5 && (f.x / 13) ** 2 + ((f.z + 24) / 9) ** 2 > 1.4);
  }, []);
  return <group>
    {flowers.map((f, i) => <group key={i} position={[f.x, 0.08, f.z]} scale={f.scale}>
      <mesh position={[0, 0.18, 0]}><cylinderGeometry args={[0.018, 0.025, 0.36, 5]} /><meshStandardMaterial color="#587b4f" /></mesh>
      <mesh position={[0, 0.39, 0]}><sphereGeometry args={[0.095, 7, 6]} /><meshStandardMaterial color={f.colour} roughness={0.8} /></mesh>
    </group>)}
  </group>;
}

function Collectible({ item, collected, onCollect }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = item.position[1] + Math.sin(clock.elapsedTime * 1.6 + item.position[0]) * 0.13;
      ref.current.rotation.y += 0.008;
    }
  });
  if (collected) return null;
  return <group ref={ref} position={item.position}>
    <mesh rotation={[0.2, 0.4, 0.1]} castShadow>
      <octahedronGeometry args={[0.42, 0]} />
      <meshStandardMaterial color={item.colour} emissive={item.colour} emissiveIntensity={1.1} roughness={0.25} metalness={0.2} />
    </mesh>
    <pointLight color={item.colour} intensity={0.7} distance={4} />
  </group>;
}

function Atmosphere({ weather, effects, quality }) {
  const ref = useRef();
  const count = quality === 'low' ? 180 : 480;
  const positions = useMemo(() => {
    const random = seededRandom(77);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (random() - 0.5) * 78;
      arr[i * 3 + 1] = random() * 18 + 1;
      arr[i * 3 + 2] = (random() - 0.5) * 78;
    }
    return arr;
  }, [count]);
  useFrame((_, delta) => {
    if (!ref.current || !effects || weather === 'clear') return;
    const attr = ref.current.geometry.attributes.position;
    const arr = attr.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] -= delta * (weather === 'snow' ? 1.3 : 8.5);
      if (weather === 'snow') arr[i * 3] += Math.sin(arr[i * 3 + 1] * 0.3) * delta * 0.8;
      if (arr[i * 3 + 1] < 0.2) {
        arr[i * 3 + 1] = 16 + Math.random() * 3;
        arr[i * 3] = (Math.random() - 0.5) * 78;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 78;
      }
    }
    attr.needsUpdate = true;
  });
  if (!effects || weather === 'clear' || weather === 'fog') return null;
  return <points ref={ref}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[positions, 3]} />
    </bufferGeometry>
    <pointsMaterial color={weather === 'snow' ? '#eaf2f1' : '#b7c7c9'} size={weather === 'snow' ? 0.11 : 0.045} transparent opacity={weather === 'snow' ? 0.78 : 0.45} sizeAttenuation />
  </points>;
}

function Lighting({ timeOfDay, weather }) {
  const sun = useRef();
  const moon = useRef();
  const ambient = useRef();
  const directional = useRef();
  const { scene } = useThree();
  const sky = useMemo(() => new THREE.Color(), []);
  const fog = useMemo(() => new THREE.Color(), []);
  const fogSky = useMemo(() => new THREE.Color('#a9b6af'), []);
  const rainSky = useMemo(() => new THREE.Color('#667c7c'), []);
  useFrame(() => {
    const t = (timeOfDay / 24) * Math.PI * 2 - Math.PI / 2;
    const daylight = THREE.MathUtils.clamp((Math.sin(t) + 0.12) / 1.12, 0.04, 1);
    const golden = Math.max(0, 1 - Math.abs(timeOfDay - 18) / 3.5) + Math.max(0, 1 - Math.abs(timeOfDay - 6) / 3.5);
    const night = 1 - daylight;
    sky.setRGB(0.20 + daylight * 0.34 + golden * 0.13, 0.27 + daylight * 0.46 + golden * 0.07, 0.30 + daylight * 0.42 + night * 0.12);
    if (weather === 'fog') sky.lerp(fogSky, 0.38);
    if (weather === 'rain') sky.lerp(rainSky, 0.28);
    scene.background = sky;
    fog.copy(sky);
    if (!scene.fog) scene.fog = new THREE.Fog(fog, 24, 92);
    scene.fog.color.copy(fog);
    scene.fog.near = weather === 'fog' ? 12 : 24;
    scene.fog.far = weather === 'fog' ? 58 : 92;
    if (ambient.current) ambient.current.intensity = 0.2 + daylight * 0.78;
    if (directional.current) {
      directional.current.intensity = 0.08 + daylight * 1.8;
      directional.current.color.set(golden > 0.15 ? '#ffd3a0' : daylight > 0.3 ? '#fff0d8' : '#9bb4db');
      directional.current.position.set(Math.cos(t) * 35, Math.max(8, Math.sin(t) * 36), -18);
    }
    if (sun.current) {
      sun.current.position.set(Math.cos(t) * 36, Math.max(-8, Math.sin(t) * 38), -18);
      sun.current.visible = daylight > 0.13;
    }
    if (moon.current) moon.current.visible = night > 0.48;
  });
  return <>
    <hemisphereLight ref={ambient} args={['#dce9e1', '#40513d', 0.8]} />
    <directionalLight ref={directional} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-36} shadow-camera-right={36} shadow-camera-top={36} shadow-camera-bottom={-36} />
    <mesh ref={sun}>
      <sphereGeometry args={[2.3, 16, 16]} />
      <meshBasicMaterial color="#ffe4b1" />
    </mesh>
    <mesh ref={moon} position={[-22, 22, -38]}>
      <sphereGeometry args={[1.25, 16, 16]} />
      <meshBasicMaterial color="#dce7ef" />
    </mesh>
  </>;
}

function Clouds({ quality }) {
  const cloudCount = quality === 'low' ? 3 : 6;
  return <group>
    {Array.from({ length: cloudCount }).map((_, i) => (
      <group key={i} position={[-34 + i * 13, 17 + (i % 2) * 3, -32 - (i % 3) * 6]}>
        {Array.from({ length: 4 }).map((__, j) => (
          <mesh key={j} position={[j * 1.65 - 2.4, Math.sin(j) * 0.35, 0]} scale={[1.8, 0.72, 0.9]}>
            <sphereGeometry args={[1, 9, 7]} />
            <meshStandardMaterial color="#e5e7df" transparent opacity={0.22} roughness={1} />
          </mesh>
        ))}
      </group>
    ))}
  </group>;
}

function Player({ playerPositionRef, controlsRef, onNearbyChange, onInteract, onCollect, collected, sensitivity = 1 }) {
  const group = useRef();
  const torso = useRef();
  const head = useRef();
  const hair = useRef();
  const backpack = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const { camera, gl } = useThree();
  const yaw = useRef(0);
  const pitch = useRef(0.28);
  const moving = useRef(false);
  const interactWasDown = useRef(false);
  const nearby = useRef(null);
  const sitting = useRef(false);
  const forward = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);
  const desiredCamera = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const direction = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const keys = controlsRef.current.keys;
    const onDown = (event) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      const key = event.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', 'e'].includes(key)) {
        if (key.startsWith('arrow')) event.preventDefault();
        keys[key] = true;
      }
    };
    const onUp = (event) => { keys[event.key.toLowerCase()] = false; };
    const onBlur = () => Object.keys(keys).forEach(key => { keys[key] = false; });
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const onPointerDown = (event) => {
      if (event.target !== gl.domElement) return;
      dragging = true; lastX = event.clientX; lastY = event.clientY;
      gl.domElement.style.cursor = 'grabbing';
    };
    const onPointerMove = (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX; lastY = event.clientY;
      yaw.current -= dx * 0.0042 * sensitivity;
      pitch.current = THREE.MathUtils.clamp(pitch.current + dy * 0.003, -0.04, 0.72);
    };
    const onPointerUp = () => { dragging = false; gl.domElement.style.cursor = 'grab'; };
    window.addEventListener('keydown', onDown, { passive: false });
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', onBlur);
    gl.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    gl.domElement.style.cursor = 'grab';
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', onBlur);
      gl.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [controlsRef, gl, sensitivity]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const keys = controlsRef.current.keys;
    const joystick = controlsRef.current.joystick;
    const locked = Boolean(controlsRef.current.locked);
    const inputX = locked ? 0 : (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + (joystick?.x || 0);
    const inputZ = locked ? 0 : (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0) - (joystick?.y || 0);
    forward.set(Math.sin(yaw.current), 0, -Math.cos(yaw.current));
    right.set(Math.cos(yaw.current), 0, Math.sin(yaw.current));
    direction.set(0, 0, 0).addScaledVector(forward, inputZ).addScaledVector(right, inputX);
    moving.current = !sitting.current && direction.lengthSq() > 0.02;
    if (moving.current && !sitting.current) {
      direction.normalize();
      const running = keys.shift;
      const speed = running ? 5.1 : 3.1;
      const nextX = playerPositionRef.current.x + direction.x * speed * dt;
      const nextZ = playerPositionRef.current.z + direction.z * speed * dt;
      const lakeValue = (nextX / 12.2) ** 2 + ((nextZ + 24) / 8.2) ** 2;
      if (Math.abs(nextX) < 50 && Math.abs(nextZ) < 50 && lakeValue > 1.05) {
        playerPositionRef.current.x = nextX;
        playerPositionRef.current.z = nextZ;
      }
      group.current.rotation.y = Math.atan2(direction.x, direction.z) + Math.PI;
    }
    if (group.current) {
      group.current.position.set(playerPositionRef.current.x, sitting.current ? 0.43 : 0.06 + (moving.current ? Math.sin(state.clock.elapsedTime * 12) * 0.035 : 0), playerPositionRef.current.z);
      if (sitting.current) group.current.rotation.y = -0.85;
      if (torso.current) torso.current.position.y = sitting.current ? 0.62 : 0.82;
      if (head.current) head.current.position.y = sitting.current ? 1.18 : 1.58;
      if (hair.current) hair.current.position.y = sitting.current ? 1.43 : 1.83;
      if (backpack.current) backpack.current.position.y = sitting.current ? 0.7 : 0.91;
      if (leftLeg.current) { leftLeg.current.position.set(-0.2, sitting.current ? 0.24 : 0.16, sitting.current ? 0.3 : 0.03); leftLeg.current.rotation.x = sitting.current ? Math.PI / 2 : 0; }
      if (rightLeg.current) { rightLeg.current.position.set(0.2, sitting.current ? 0.24 : 0.16, sitting.current ? 0.3 : 0.03); rightLeg.current.rotation.x = sitting.current ? Math.PI / 2 : 0; }
    }

    target.set(playerPositionRef.current.x, sitting.current ? 1.3 : 1.35, playerPositionRef.current.z);
    const cameraDistance = sitting.current ? 6.2 : 7.4;
    desiredCamera.set(
      playerPositionRef.current.x - forward.x * (cameraDistance * Math.cos(pitch.current)),
      (sitting.current ? 2.75 : 3.1) + pitch.current * 3.2,
      playerPositionRef.current.z - forward.z * (cameraDistance * Math.cos(pitch.current))
    );
    camera.position.lerp(desiredCamera, 1 - Math.exp(-dt * 4.8));
    camera.lookAt(target);

    let nearest = null;
    let nearestDistance = Infinity;
    if (sitting.current) {
      nearest = { id: 'stand', label: 'Stand up', distance: 0 };
      nearestDistance = 0;
    }
    const benchDistance = Math.hypot(playerPositionRef.current.x + 7.7, playerPositionRef.current.z + 17.2);
    if (!sitting.current && benchDistance < 3.5) { nearest = { id: 'bench', label: 'Sit by the lake', distance: benchDistance }; nearestDistance = benchDistance; }
    const deskDistance = Math.hypot(playerPositionRef.current.x - 8, playerPositionRef.current.z - 6.8);
    if (!sitting.current && deskDistance < 3.8 && deskDistance < nearestDistance) { nearest = { id: 'notebook', label: 'Open the notebook', distance: deskDistance }; nearestDistance = deskDistance; }
    COLLECTIBLES.forEach(item => {
      if (collected.includes(item.id)) return;
      const distance = Math.hypot(playerPositionRef.current.x - item.position[0], playerPositionRef.current.z - item.position[2]);
      if (!sitting.current && distance < 2.3 && distance < nearestDistance) {
        nearest = { id: item.id, label: `Collect ${item.name}`, distance };
        nearestDistance = distance;
      }
    });
    const nextId = nearest?.id || null;
    if (nearby.current !== nextId) {
      nearby.current = nextId;
      onNearbyChange(nearest);
    }
    const interactDown = !locked && Boolean(keys.e);
    if (interactDown && !interactWasDown.current && nearest) {
      if (nearest.id === 'notebook') onInteract();
      else if (nearest.id === 'bench') { sitting.current = true; onNearbyChange({ id: 'stand', label: 'Stand up' }); }
      else if (nearest.id === 'stand') { sitting.current = false; onNearbyChange(null); }
      else onCollect(nearest.id);
    }
    interactWasDown.current = interactDown;
  });

  return <group ref={group}>
    {/* A small, friendly trail wanderer. */}
    <mesh ref={torso} position={[0, 0.82, 0]} castShadow>
      <capsuleGeometry args={[0.34, 0.68, 5, 8]} />
      <meshStandardMaterial color="#d2a77d" roughness={0.95} />
    </mesh>
    <mesh ref={head} position={[0, 1.58, 0]} castShadow>
      <sphereGeometry args={[0.32, 12, 10]} />
      <meshStandardMaterial color="#e5bd98" roughness={0.95} />
    </mesh>
    <mesh ref={hair} position={[0, 1.83, -0.02]} castShadow>
      <sphereGeometry args={[0.34, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      <meshStandardMaterial color="#5d4b3e" roughness={1} />
    </mesh>
    <mesh ref={backpack} position={[0, 0.91, 0.32]} castShadow>
      <boxGeometry args={[0.48, 0.48, 0.16]} />
      <meshStandardMaterial color="#7e9b80" roughness={1} />
    </mesh>
    <mesh ref={leftLeg} position={[-0.17, 0.16, 0.03]} castShadow>
      <capsuleGeometry args={[0.13, 0.23, 3, 6]} />
      <meshStandardMaterial color="#57473b" />
    </mesh>
    <mesh ref={rightLeg} position={[0.17, 0.16, 0.03]} castShadow>
      <capsuleGeometry args={[0.13, 0.23, 3, 6]} />
      <meshStandardMaterial color="#57473b" />
    </mesh>
  </group>;
}

export default function World({ playerPositionRef, controlsRef, onNearbyChange, onInteract, onCollect, collected, timeOfDay, weather, effects, quality, sensitivity = 1 }) {
  return <>
    <Lighting timeOfDay={timeOfDay} weather={weather} />
    <Ground />
    <Mountains />
    <TreeField quality={quality} />
    <Cabin />
    <LittleHut />
    <Bridge />
    <Lake />
    <Waterfall />
    <LakesideBench />
    <Flowers />
    <Clouds quality={quality} />
    <Atmosphere weather={weather} effects={effects} quality={quality} />
    {COLLECTIBLES.map(item => <Collectible key={item.id} item={item} collected={collected.includes(item.id)} />)}
    <Player
      playerPositionRef={playerPositionRef}
      controlsRef={controlsRef}
      onNearbyChange={onNearbyChange}
      onInteract={onInteract}
      onCollect={onCollect}
      collected={collected}
      sensitivity={sensitivity}
    />
  </>;
}
