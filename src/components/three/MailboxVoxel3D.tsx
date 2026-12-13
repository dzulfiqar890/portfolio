'use client';

import React, { useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { Scene3D } from './Scene3D';

function PixelMailboxFallback({ submitted }: { submitted: boolean }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="w-40 h-40 mx-auto pixel-render">
      <rect x="54" y="68" width="12" height="44" fill="#F3F1F4" />
      <rect x="28" y="36" width="64" height="36" fill="#3A2CFF" />
      <rect x="34" y="44" width="20" height="8" fill="#141414" />
      {/* Flag rises when submitted */}
      <rect
        x="84"
        y={submitted ? '12' : '42'}
        width="6"
        height="24"
        fill="#FF3E9E"
      />
      <rect
        x="90"
        y={submitted ? '12' : '42'}
        width="14"
        height="10"
        fill="#FFEF5E"
      />
    </svg>
  );
}

function MailboxMesh({ submitted }: { submitted: boolean }) {
  const { invalidate } = useThree();
  const [pose, setPose] = useState(0);

  useEffect(() => {
    invalidate();
  }, [submitted, pose, invalidate]);

  return (
    <group
      rotation={[0.2, pose ? 0.6 : -0.35, 0]}
      onClick={() => setPose((p) => (p === 0 ? 1 : 0))}
    >
      {/* Post */}
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[0.35, 1.8, 0.35]} />
        <meshLambertMaterial color="#F3F1F4" flatShading />
      </mesh>
      {/* Box Body */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[1.4, 0.9, 1.8]} />
        <meshLambertMaterial color="#3A2CFF" flatShading />
      </mesh>
      {/* Flag */}
      <mesh position={[0.78, submitted ? 0.95 : 0.35, 0.2]}>
        <boxGeometry args={[0.12, 0.85, 0.35]} />
        <meshLambertMaterial color="#FF3E9E" flatShading />
      </mesh>
      {/* Envelope */}
      <mesh position={[0, submitted ? 0.3 : 0.45, submitted ? 0.4 : 1.15]}>
        <boxGeometry args={[0.7, 0.45, 0.1]} />
        <meshLambertMaterial color="#FFEF5E" flatShading />
      </mesh>
    </group>
  );
}

export function MailboxVoxel3D({ submitted }: { submitted: boolean }) {
  return (
    <Scene3D
      id="contact-mailbox"
      cameraPosition={[2.6, 1.8, 3.2]}
      frameloop="demand"
      fallback={<PixelMailboxFallback submitted={submitted} />}
      className="w-full h-[220px]"
    >
      <MailboxMesh submitted={submitted} />
    </Scene3D>
  );
}
