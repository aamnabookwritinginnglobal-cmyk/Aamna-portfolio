"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import {
  AdditiveBlending,
  Group,
  MathUtils,
  Mesh,
  PointLight,
  Shape,
} from "three";

const TAU = Math.PI * 2;
const segmentAngles = Array.from(
  { length: 7 },
  (_, index) => (index * TAU) / 7,
);
const logoScale = 0.054;
const toX = (x: number) => (x - 22) * logoScale;
const toY = (y: number) => (18 - y) * logoScale;
const logoExtrusion = {
  depth: 0.18,
  bevelEnabled: true,
  bevelSize: 0.032,
  bevelThickness: 0.034,
  bevelSegments: 3,
  curveSegments: 16,
};

function logoStroke(from: number, to: number, height: number) {
  const shape = new Shape();
  const y = toY(height);
  const edge = 2.12 * logoScale;
  shape.moveTo(toX(from), y - edge);
  shape.lineTo(toX(to), y - edge);
  shape.absarc(toX(to), y, edge, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(toX(from), y + edge);
  shape.absarc(toX(from), y, edge, Math.PI / 2, Math.PI * 1.5, false);
  shape.closePath();
  return shape;
}

function AFLogo() {
  const mark = useRef<Group>(null);
  const [letter, top, middle, dot] = useMemo(() => {
    const a = new Shape();
    [
      [1, 31],
      [14, 4],
      [18, 4],
      [31, 31],
      [27, 33],
      [16, 10.3],
      [5, 33],
    ].forEach(([x, y], index) => {
      if (index === 0) a.moveTo(toX(x), toY(y));
      else a.lineTo(toX(x), toY(y));
    });
    a.closePath();
    const accent = new Shape();
    accent.absarc(toX(16.5), toY(24), 1.8 * logoScale, 0, TAU, false);
    return [a, logoStroke(22, 41, 5), logoStroke(29, 35, 18), accent];
  }, []);

  useFrame(({ clock }) => {
    if (!mark.current) return;
    mark.current.rotation.y = Math.sin(clock.elapsedTime * 0.62) * 0.16;
    mark.current.rotation.x = Math.cos(clock.elapsedTime * 0.47) * 0.06;
  });

  return (
    <group ref={mark} position={[0, 0.015, 0.4]} name="AF monogram">
      {[letter, top, middle].map((shape, index) => (
        <mesh key={index}>
          <extrudeGeometry args={[shape, logoExtrusion]} />
          <meshStandardMaterial
            attach="material-0"
            color="#edf5ef"
            metalness={0.86}
            roughness={0.25}
            emissive="#358d49"
            emissiveIntensity={0.16}
          />
          <meshStandardMaterial
            attach="material-1"
            color="#59835a"
            metalness={0.89}
            roughness={0.3}
            emissive="#8cd931"
            emissiveIntensity={0.26}
          />
        </mesh>
      ))}
      <mesh>
        <extrudeGeometry args={[dot, { ...logoExtrusion, bevelSize: 0.016 }]} />
        <meshStandardMaterial
          color="#b8ff35"
          metalness={0.33}
          roughness={0.26}
          emissive="#8ddd29"
          emissiveIntensity={0.75}
        />
      </mesh>
    </group>
  );
}

function MechanicalRing({
  radius,
  axis,
  speed,
  phase,
}: {
  radius: number;
  axis: [number, number, number];
  speed: number;
  phase: number;
}) {
  const rotation = useRef<Group>(null);
  const spark = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!rotation.current || !spark.current) return;
    const time = clock.elapsedTime;
    rotation.current.rotation.z =
      phase + time * speed + Math.sin(time * 0.35 + phase) * 0.08;
    const angle = phase + time * 0.56;
    spark.current.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      0,
    );
  });
  return (
    <group rotation={axis}>
      <group ref={rotation}>
        <mesh>
          <torusGeometry args={[radius, 0.027, 7, 84]} />
          <meshStandardMaterial
            color="#52675e"
            metalness={0.92}
            roughness={0.26}
          />
        </mesh>
        {segmentAngles.map((angle, index) => (
          <group key={angle} rotation={[0, 0, angle]}>
            <mesh>
              <torusGeometry args={[radius, 0.084, 8, 11, 0.66]} />
              <meshStandardMaterial
                color={index % 2 ? "#263630" : "#819087"}
                metalness={0.9}
                roughness={0.28}
              />
            </mesh>
            <mesh position={[0, 0, 0.072]}>
              <torusGeometry args={[radius, 0.012, 5, 11, 0.56]} />
              <meshBasicMaterial color={index % 2 ? "#70897f" : "#b8ff35"} />
            </mesh>
            <mesh position={[radius, 0, 0]}>
              <boxGeometry args={[0.14, 0.105, 0.14]} />
              <meshStandardMaterial
                color="#596861"
                metalness={0.85}
                roughness={0.27}
              />
            </mesh>
          </group>
        ))}
        <mesh ref={spark}>
          <sphereGeometry args={[0.038, 8, 6]} />
          <meshBasicMaterial color="#eeffa1" />
        </mesh>
      </group>
    </group>
  );
}

function NeuralCore() {
  const assembly = useRef<Group>(null);
  const dust = useRef<Group>(null);
  const light = useRef<PointLight>(null);
  const fragments = useRef<Group>(null);
  const points = useMemo(() => {
    const particles: number[] = [];
    for (let i = 0; i < 106; i++) {
      const radius = 2.04 + (Math.sin(i * 89.4) + 1) * 0.9;
      const theta = i * 2.399963;
      particles.push(
        Math.cos(theta) * radius,
        Math.sin(i * 13.24) * 0.98,
        Math.sin(theta) * radius,
      );
    }
    return new Float32Array(particles);
  }, []);
  useFrame(({ clock, pointer, camera }, delta) => {
    const time = clock.elapsedTime;
    const blend = 1 - Math.exp(-Math.min(delta, 0.06) * 4.75);
    const proximity = Math.max(0, 1 - Math.hypot(pointer.x, pointer.y));
    if (assembly.current) {
      assembly.current.rotation.y = MathUtils.lerp(
        assembly.current.rotation.y,
        0.18 + pointer.x * 0.36,
        blend,
      );
      assembly.current.rotation.x = MathUtils.lerp(
        assembly.current.rotation.x,
        -0.08 - pointer.y * 0.23,
        blend,
      );
      assembly.current.position.y = 0.055 * Math.sin(time * 0.78);
    }
    if (dust.current) {
      dust.current.rotation.y = time * 0.046;
      dust.current.position.x = MathUtils.lerp(
        dust.current.position.x,
        pointer.x * 0.16,
        blend,
      );
    }
    if (fragments.current) fragments.current.rotation.y = -time * 0.13;
    if (light.current) light.current.intensity = 18 + proximity * 9;
    camera.position.x = MathUtils.lerp(
      camera.position.x,
      pointer.x * 0.28,
      blend * 0.6,
    );
    camera.position.y = MathUtils.lerp(
      camera.position.y,
      0.28 + pointer.y * 0.13,
      blend * 0.6,
    );
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <pointLight
        ref={light}
        position={[-1.2, -1.4, 2.4]}
        color="#b8ff35"
        intensity={22}
      />
      <group ref={assembly}>
        <AFLogo />
        <MechanicalRing
          radius={1.25}
          axis={[0.29, 0.32, -0.1]}
          speed={0.23}
          phase={0.15}
        />
        <MechanicalRing
          radius={1.52}
          axis={[-0.83, 0.66, 0.3]}
          speed={-0.16}
          phase={1.1}
        />
        <MechanicalRing
          radius={1.77}
          axis={[1.2, -0.47, -0.18]}
          speed={0.12}
          phase={0.8}
        />
        <group ref={fragments}>
          {Array.from({ length: 8 }, (_, index) => {
            const angle = (index * TAU) / 8;
            return (
              <mesh
                key={index}
                position={[
                  Math.cos(angle) * 1.98,
                  (index % 2 ? 0.16 : -0.16) + Math.sin(angle) * 0.4,
                  Math.sin(angle) * 1.18,
                ]}
                rotation={[angle / 3, angle, 0]}
              >
                <boxGeometry args={[0.11, 0.17, 0.05]} />
                <meshPhysicalMaterial
                  color="#8ab6a3"
                  metalness={0.55}
                  roughness={0.2}
                  transparent
                  opacity={0.64}
                />
              </mesh>
            );
          })}
        </group>
      </group>
      <group ref={dust}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[points, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#9fdc78"
            size={0.022}
            transparent
            opacity={0.64}
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </points>
      </group>
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0.28, 6.35], fov: 41 }}
    >
      <ambientLight intensity={0.86} />
      <directionalLight position={[3, 4, 5]} color="#effcf7" intensity={2.7} />
      <Environment resolution={128} frames={1}>
        <Lightformer
          intensity={3}
          color="#ebf7f6"
          position={[-2, 4, 3]}
          scale={[5, 2]}
        />
        <Lightformer
          intensity={2.3}
          color="#c3f47f"
          position={[3, -2, -3]}
          scale={[3, 1]}
        />
        <Lightformer
          intensity={1.4}
          color="#a8bfb8"
          position={[0, 1, 5]}
          scale={[4, 1]}
        />
      </Environment>
      <NeuralCore />
    </Canvas>
  );
}
