'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useApp } from '@/context/AppContext';
import { TECH_STACK_DATA } from '@/data/techStack';
import { Scene3D } from './Scene3D';

const PALETTE: Record<string, string> = {
  blue: '#3A2CFF',
  pink: '#FF3E9E',
  yellow: '#FFEF5E',
  sky: '#62B8E8',
  grass: '#3FBF4A',
  violet: '#A445F0',
};

interface CubeBody {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  color: string;
}

function CubesSim({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const bodies = useMemo<CubeBody[]>(() => {
    const arr: CubeBody[] = [];
    for (let i = 0; i < count; i++) {
      const tech = TECH_STACK_DATA[i % TECH_STACK_DATA.length];
      arr.push({
        pos: new THREE.Vector3(
          ((i % 5) - 2) * 1.1,
          1.2 + Math.floor(i / 5) * 1.1,
          ((i % 3) - 1) * 0.9
        ),
        vel: new THREE.Vector3(
          ((i % 2 === 0 ? 1 : -1) * 0.6),
          0,
          ((i % 3) - 1) * 0.4
        ),
        rot: new THREE.Euler(i * 0.2, i * 0.4, 0),
        color: PALETTE[tech?.colorToken ?? 'blue'] ?? '#3A2CFF',
      });
    }
    return arr;
  }, [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const c = new THREE.Color();
    bodies.forEach((b, i) => {
      c.set(b.color);
      mesh.setColorAt(i, c);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [bodies]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (!b) continue;
      b.vel.y -= 9.8 * dt;
      b.pos.addScaledVector(b.vel, dt);

      // Floor & wall bounce
      if (b.pos.y < -1.2) {
        b.pos.y = -1.2;
        b.vel.y = Math.abs(b.vel.y) * 0.65;
        if (Math.abs(b.vel.y) < 0.2) b.vel.y = 0;
      }
      if (Math.abs(b.pos.x) > 2.8) {
        b.pos.x = Math.sign(b.pos.x) * 2.8;
        b.vel.x *= -0.75;
      }
      if (Math.abs(b.pos.z) > 2.0) {
        b.pos.z = Math.sign(b.pos.z) * 2.0;
        b.vel.z *= -0.75;
      }

      b.rot.x += b.vel.z * dt;
      b.rot.y += b.vel.x * dt;

      dummy.position.copy(b.pos);
      dummy.rotation.copy(b.rot);
      dummy.scale.setScalar(0.75);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  const scatterCubes = () => {
    for (const b of bodies) {
      b.vel.set(
        (Math.random() - 0.5) * 6,
        3.5 + Math.random() * 3.5,
        (Math.random() - 0.5) * 5
      );
    }
  };

  return (
    <>
      <OrbitControls enableZoom={false} enablePan={false} />
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, count]}
        onClick={scatterCubes}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshLambertMaterial flatShading />
      </instancedMesh>
    </>
  );
}

export function CubePlayground3D({ fallback }: { fallback: React.ReactNode }) {
  const { qualityTier } = useApp();
  const count = qualityTier === 'medium' ? 12 : 20;

  return (
    <Scene3D
      id="tech-playground"
      cameraPosition={[0, 2.2, 6.5]}
      fallback={fallback}
      className="w-full h-[380px] sm:h-[440px]"
    >
      <CubesSim count={count} />
    </Scene3D>
  );
}
