'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';

interface CanvasRegistryValue {
  activeCanvases: string[];
  requestMount: (id: string) => boolean;
  releaseMount: (id: string) => void;
  lastDrawCalls: number;
  setLastDrawCalls: (calls: number) => void;
}

const CanvasRegistryContext = createContext<CanvasRegistryValue>({
  activeCanvases: [],
  requestMount: () => true,
  releaseMount: () => {},
  lastDrawCalls: 0,
  setLastDrawCalls: () => {},
});

const MAX_ACTIVE_CANVASES = 2;

export function CanvasRegistryProvider({ children }: { children: React.ReactNode }) {
  const [activeCanvases, setActiveCanvases] = useState<string[]>([]);
  const [lastDrawCalls, setLastDrawCalls] = useState(0);

  const requestMount = useCallback((id: string): boolean => {
    let allowed = false;
    setActiveCanvases((prev) => {
      if (prev.includes(id)) {
        allowed = true;
        return prev;
      }
      if (prev.length < MAX_ACTIVE_CANVASES) {
        allowed = true;
        return [...prev, id];
      }
      // Evict oldest offscreen/earlier canvas if limit reached
      allowed = true;
      return [...prev.slice(1), id];
    });
    return allowed;
  }, []);

  const releaseMount = useCallback((id: string) => {
    setActiveCanvases((prev) => prev.filter((item) => item !== id));
  }, []);

  return (
    <CanvasRegistryContext.Provider
      value={{
        activeCanvases,
        requestMount,
        releaseMount,
        lastDrawCalls,
        setLastDrawCalls,
      }}
    >
      {children}
    </CanvasRegistryContext.Provider>
  );
}

export function useCanvasRegistry() {
  return useContext(CanvasRegistryContext);
}
