'use client';

import React, { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { useApp } from '@/context/AppContext';
import { useInView } from '@/hooks/useInView';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { useCanvasRegistry } from './CanvasManager';

function DrawCallReporter({ active }: { active: boolean }) {
  const { gl } = useThree();
  const { setLastDrawCalls } = useCanvasRegistry();

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setLastDrawCalls(gl.info.render.calls);
    }, 500);
    return () => window.clearInterval(id);
  }, [active, gl, setLastDrawCalls]);

  return null;
}

interface Scene3DProps {
  id: string;
  fallback: React.ReactNode;
  orthographic?: boolean;
  cameraPosition?: [number, number, number];
  zoom?: number;
  frameloop?: 'always' | 'demand';
  className?: string;
  children: React.ReactNode;
}

export function Scene3D({
  id,
  fallback,
  orthographic = false,
  cameraPosition = [4, 4, 4],
  zoom = 45,
  frameloop = 'always',
  className = '',
  children,
}: Scene3DProps) {
  const { qualityTier, downgradeTier, debugMode } = useApp();
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '100% 0px', threshold: 0 });
  const { activeCanvases, requestMount, releaseMount } = useCanvasRegistry();

  useEffect(() => {
    if (qualityTier === 'low') {
      releaseMount(id);
      return;
    }
    if (inView) {
      requestMount(id);
    } else {
      releaseMount(id);
    }
    return () => releaseMount(id);
  }, [id, inView, qualityTier, requestMount, releaseMount]);

  const isAllowed = activeCanvases.includes(id);
  const pixelScale = qualityTier === 'medium' ? 4 : 3;

  if (qualityTier === 'low' || !inView || !isAllowed) {
    return (
      <div ref={ref} className={`w-full h-full ${className}`}>
        {fallback}
      </div>
    );
  }

  return (
    <div ref={ref} className={`w-full h-full ${className}`}>
      <ErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            orthographic={orthographic}
            camera={
              orthographic
                ? { position: cameraPosition, zoom }
                : { position: cameraPosition, fov: 45 }
            }
            dpr={1 / pixelScale}
            frameloop={frameloop}
            gl={{ antialias: false, powerPreference: 'low-power', alpha: true }}
            style={{ imageRendering: 'pixelated', width: '100%', height: '100%' }}
          >
            <PerformanceMonitor
              onDecline={() => {
                if (qualityTier === 'high') downgradeTier('medium');
                else if (qualityTier === 'medium') downgradeTier('low');
              }}
            />
            {debugMode && <DrawCallReporter active={debugMode} />}
            <ambientLight intensity={0.85} />
            <directionalLight position={[5, 8, 5]} intensity={1.1} />
            {children}
          </Canvas>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
