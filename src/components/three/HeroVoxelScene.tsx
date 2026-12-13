'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useApp } from '@/context/AppContext';
import { Scene3D } from './Scene3D';
import { PixelDeskIllustration } from '@/assets/sprites/PixelSprites';

interface VoxelSpec {
  pos: [number, number, number];
  scale: [number, number, number];
  color: string;
}

function HeroVoxels() {
  const { theme } = useApp();
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const [jumpTimer, setJumpTimer] = useState(0);

  const voxels = useMemo<VoxelSpec[]>(() => {
    const isNight = theme === 'night';
    const deskColor = isNight ? '#FFF275' : '#FFEF5E';
    const laptopColor = isNight ? '#6B62FF' : '#3A2CFF';
    const accentPink = isNight ? '#FF5CAD' : '#FF3E9E';
    return [
      // Desk top
      { pos: [0, 0, 0], scale: [2.6, 0.2, 1.4], color: deskColor },
      // Desk legs
      { pos: [-1.1, -0.55, -0.5], scale: [0.2, 0.9, 0.2], color: '#141414' },
      { pos: [1.1, -0.55, -0.5], scale: [0.2, 0.9, 0.2], color: '#141414' },
      { pos: [-1.1, -0.55, 0.5], scale: [0.2, 0.9, 0.2], color: '#141414' },
      { pos: [1.1, -0.55, 0.5], scale: [0.2, 0.9, 0.2], color: '#141414' },
      // Laptop screen & base
      { pos: [0, 0.2, 0.1], scale: [0.9, 0.1, 0.6], color: '#F3F1F4' },
      { pos: [0, 0.55, -0.15], scale: [0.9, 0.65, 0.1], color: laptopColor },
      // Mug & Plant
      { pos: [0.9, 0.25, 0.2], scale: [0.25, 0.3, 0.25], color: accentPink },
      { pos: [-0.95, 0.25, -0.2], scale: [0.3, 0.3, 0.3], color: '#A445F0' },
      { pos: [-0.95, 0.55, -0.2], scale: [0.36, 0.35, 0.36], color: '#3FBF4A' },
      // Character torso & head
      { pos: [0, 0.45, 0.9], scale: [0.65, 0.7, 0.45], color: '#F3F1F4' },
      { pos: [0, 1.05, 0.9], scale: [0.55, 0.55, 0.55], color: '#E0AC88' },
      { pos: [0, 1.35, 0.9], scale: [0.6, 0.22, 0.6], color: '#141414' },
    ];
  }, [theme]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    voxels.forEach((v, i) => {
      dummy.position.set(...v.pos);
      dummy.scale.set(...v.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      color.set(v.color);
      mesh.setColorAt(i, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [voxels]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.25;
    if (jumpTimer > 0) {
      const next = Math.max(0, jumpTimer - delta * 3);
      setJumpTimer(next);
      groupRef.current.position.y = Math.sin(next * Math.PI) * 0.5;
    } else {
      groupRef.current.position.y = 0;
    }
  });

  return (
    <>
      <OrbitControls enableZoom={false} enablePan={false} />
      <group
        ref={groupRef}
        onClick={() => setJumpTimer(1)}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
        }}
      >
        <instancedMesh ref={meshRef} args={[undefined, undefined, voxels.length]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshLambertMaterial flatShading />
        </instancedMesh>
      </group>
    </>
  );
}

export function HeroVoxelScene() {
  return (
    <Scene3D
      id="hero-voxel"
      orthographic
      cameraPosition={[5, 4, 5]}
      zoom={52}
      fallback={<PixelDeskIllustration />}
      className="w-full h-[280px]"
    >
      <HeroVoxels />
    </Scene3D>
  );
}
